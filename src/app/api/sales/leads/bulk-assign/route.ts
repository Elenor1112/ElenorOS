import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireUser, audit, toErrorResponse, ApiError } from "@/lib/api";
import { can } from "@/lib/rbac";
import {
  leadVisibilityFilter, logSalesActivity, SALES_ACTIVITY, notifySales, requireSalesModule,
} from "@/lib/sales";

const bulkAssignSchema = z.object({
  leadIds: z.array(z.string().min(1)).min(1, "Select at least one lead.").max(500),
  ownerId: z.string().min(1, "Choose who should own the leads."),
});

/**
 * Hand several leads to one owner in a single step.
 *
 * Built for clearing out a departed salesperson's book: filter the list by
 * their name, select the leads, and give them to someone active. Gated on
 * Sales.Assign, the same permission the single-lead owner change uses, so the
 * PR & Sales Manager (and super admins) can do it and sales members cannot.
 *
 * Each lead gets the same history row, activity entry and audit trail a
 * one-at-a-time reassignment would, so the timeline cannot tell them apart.
 */
export async function POST(req: NextRequest) {
  try {
    const user = requireSalesModule(await requireUser());
    if (!can(user, "Sales.Assign")) throw new ApiError(403, "Missing permission: Sales.Assign");

    const { leadIds, ownerId } = bulkAssignSchema.parse(await req.json());

    const owner = await db.user.findFirst({
      where: { id: ownerId, status: "ACTIVE" },
      select: { id: true, firstName: true, lastName: true },
    });
    if (!owner) throw new ApiError(400, "The selected owner is not an active user.");

    // Only leads the caller can see, and only those actually changing hands.
    const leads = await db.lead.findMany({
      where: { id: { in: [...new Set(leadIds)] }, ...leadVisibilityFilter(user) },
      select: { id: true, code: true, companyName: true, ownerId: true },
    });
    const moving = leads.filter((l) => l.ownerId !== ownerId);
    if (!moving.length) {
      return NextResponse.json({ assigned: 0, message: "Those leads already belong to this owner." });
    }

    const now = new Date();
    const ids = moving.map((l) => l.id);
    await db.$transaction([
      db.lead.updateMany({ where: { id: { in: ids } }, data: { ownerId } }),
      // Close the open history rows before opening the new ones, so the
      // timeline never shows two owners at once.
      db.leadOwnerAssignment.updateMany({
        where: { leadId: { in: ids }, unassignedAt: null },
        data: { unassignedAt: now },
      }),
      db.leadOwnerAssignment.createMany({
        data: ids.map((leadId) => ({ leadId, ownerId, assignedById: user.id, assignedAt: now })),
      }),
    ]);

    for (const lead of moving) {
      await logSalesActivity({
        leadId: lead.id, actorId: user.id, verb: SALES_ACTIVITY.LEAD_ASSIGNED,
        meta: { from: lead.ownerId, to: ownerId, bulk: true }, at: now,
      });
    }

    await audit({
      actorId: user.id, action: "sales.lead.bulk_assign", entity: "lead", entityId: ids[0],
      oldValue: { leads: moving.map((l) => ({ id: l.id, ownerId: l.ownerId })) },
      newValue: { ownerId, count: moving.length },
    });

    // One notification for the batch rather than one per lead.
    if (ownerId !== user.id) {
      const single = moving.length === 1 ? moving[0] : null;
      await notifySales({
        ownerId, excludeActorId: user.id, includeManagers: false,
        type: "TASK_ASSIGNED",
        title: single ? "New lead assigned" : `${moving.length} leads assigned to you`,
        body: single
          ? `${user.firstName} ${user.lastName} assigned ${single.companyName} (${single.code}) to you.`
          : `${user.firstName} ${user.lastName} assigned ${moving.length} leads to you.`,
        link: single ? `/sales/leads/${single.id}` : `/sales/leads?owner=${ownerId}`,
        meta: { leadIds: ids },
      });
    }

    return NextResponse.json({
      assigned: moving.length,
      message: `${moving.length} lead${moving.length === 1 ? "" : "s"} assigned to ${owner.firstName} ${owner.lastName}.`,
    });
  } catch (e) {
    return toErrorResponse(e);
  }
}
