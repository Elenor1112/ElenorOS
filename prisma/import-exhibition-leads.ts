/**
 * One-off import of the 31 leads collected at the exhibition (Nov 2026).
 *
 * Owner: Nevin. "Got the number" (sourcedBy): Peter. Source: EVENT.
 * Writes the same rows POST /api/sales/leads does: the lead, its opening stage
 * change, its first owner assignment, a lead.created activity and an audit row.
 *
 * Safe to re-run: a lead whose company name already exists is skipped.
 *
 * Usage:
 *   npx tsx prisma/import-exhibition-leads.ts           # dry run (default)
 *   npx tsx prisma/import-exhibition-leads.ts --apply   # writes
 */
import { PrismaClient, type LeadPriority } from "@prisma/client";

const db = new PrismaClient();
const APPLY = process.argv.includes("--apply");

const STAGE = "CONTACTED" as const;
const PROBABILITY = 10; // STAGE_PROBABILITY.CONTACTED in src/lib/sales.ts
const NEXT_WEEK = new Date("2026-11-23T08:00:00Z"); // 10:00 Cairo

type Row = {
  company: string;
  contact?: string;
  jobTitle?: string;
  phone?: string;
  email?: string;
  priority?: LeadPriority;
  country?: string;
  city?: string;
  tags?: string[];
  notes: string[];
  followUpNextWeek?: boolean;
};

const SMM = "Social Media Management";
const PROD = "Production";
const EVENTS = "Event Planning";
const WEB = "Website Development";
const AI_CALLER = "AI Caller";

const LEADS: Row[] = [
  {
    company: "Wireless Dynamic", contact: "Ms. Lamia", phone: "+20 100 965 4555", priority: "HIGH",
    tags: [SMM, PROD],
    notes: [
      "Requirements: Social Media Management and Production.",
      "Opportunity: Interested in our services, with a potential project starting at the beginning of next year.",
      "Next Step: Website and portfolio were sent via WhatsApp.",
    ],
  },
  {
    company: "Noventic", contact: "Nour", jobTitle: "Marketing Department", phone: "01000624026",
    tags: [SMM, PROD], followUpNextWeek: true,
    notes: [
      "Requirements: Social Media Management and Production.",
      "Next Step: Website and portfolio sent via WhatsApp. Follow up in one week.",
    ],
  },
  {
    company: "Tazkarti", contact: "Hassan Afifi", jobTitle: "CRM Manager", phone: "01000150091",
    tags: ["Giveaways"], followUpNextWeek: true,
    notes: ["Requirements: Giveaways.", "Next Step: Send a follow-up message next week."],
  },
  {
    company: "Nutaniux", contact: "Shnadha", jobTitle: "Marketing Department",
    email: "shnadha.subnamanian@nutaniux.com", phone: "+971 52 795 9889", country: "United Arab Emirates",
    notes: ["Next Step: Send company information and portfolio via email."],
  },
  {
    company: "WE", contact: "Lamis Salah", jobTitle: "Marketing Communications",
    email: "Lamis.salah@te.eh", phone: "+20 100 589 8654",
    notes: ["Next Step: Contacted via WhatsApp and requested to send our information by email."],
  },
  {
    company: "Canon", contact: "Dima", jobTitle: "Marketing Department",
    email: "Dima.Horani@Canon-me.com", phone: "00971508656804", country: "United Arab Emirates",
    tags: [SMM],
    notes: [
      "Requirements: Social Media Management for the Middle East and Africa.",
      "Next Step: Initial WhatsApp communication established. Send company profile and portfolio via email.",
    ],
  },
  {
    company: "Dell", contact: "Sohila Saad", jobTitle: "Marketing",
    email: "Sohila.Saad@dellteam.com", phone: "01015850090",
    notes: [
      "Opportunity: Potential collaboration to be explored.",
      "Next Step: Send company information via WhatsApp and email.",
    ],
  },
  {
    company: "Forty Net", contact: "Dalia", jobTitle: "Marketing Department", phone: "01067162366",
    notes: ["Next Step: Send company website and portfolio via WhatsApp."],
  },
  {
    company: "TBS", contact: "Shahenda Helal", jobTitle: "Marketing Manager", phone: "01222396888",
    notes: ["Next Step: Send company information and portfolio via WhatsApp."],
  },
  {
    company: "ABC Engineering", contact: "Akram Sayed", jobTitle: "Purchasing Manager", phone: "01201289865",
    tags: [AI_CALLER],
    notes: [
      "Opportunity: Discussed the possibility of introducing our AI Caller service.",
      "Next Step: Continue communication via WhatsApp.",
    ],
  },
  {
    company: "IOT Misr", contact: "Reem", jobTitle: "Marketing Department", phone: "01105486081",
    tags: [SMM, "TV Shows", "Magazine Production"],
    notes: [
      "Requirements: Social Media Management, TV Shows, and Magazine Production.",
      "Specific Interest: Forbes.",
      "Next Step: Send company information and portfolio via WhatsApp.",
    ],
  },
  {
    company: "Apex", contact: "Noura Shalaby", jobTitle: "Senior Sales Account Manager", phone: "01114005757",
    priority: "URGENT", tags: [WEB, SMM, PROD, EVENTS, AI_CALLER],
    notes: [
      "Requirements: Website Development, Social Media Management, Production, Event Planning, AI Caller.",
      "Next Step: Send company information and portfolio via WhatsApp and arrange further discussions.",
    ],
  },
  {
    company: "EgyptAir", contact: "Moshira El-Ghoneimy", phone: "01019489597",
    notes: [
      "Opportunity: She offered to connect us with someone from the Marketing Department.",
      "Next Step: Follow up to obtain the marketing contact.",
    ],
  },
  {
    company: "Wailsl Digital", contact: "Nour Bilal", phone: "01030029429",
    tags: [SMM, PROD, "AI Videos"],
    notes: [
      "Requirements: Social Media Management and Production.",
      "Specific Interest: AI Videos.",
      "Next Step: Send AI video samples via WhatsApp.",
    ],
  },
  {
    company: "E-Health", contact: "Manar Kamal", phone: "01099881298",
    notes: ["Next Step: Send company information and portfolio via WhatsApp."],
  },
  {
    company: "Orange", contact: "Nada", phone: "01212122030",
    notes: [
      "Opportunity: Nada can connect us with Yassin or Laith from Orange's Marketing Team.",
      "Next Step: Follow up with Nada to establish contact with the marketing representatives.",
    ],
  },
  {
    company: "Mobi Egypt", contact: "Rania", jobTitle: "Public Relations Manager", phone: "01201789731",
    tags: [EVENTS, "App Development", WEB, SMM],
    notes: [
      "Company Activity: Mobile tower installation and maintenance for telecommunications companies.",
      "Requirements: Event Planning (upcoming events in June), Application Development, Website Development, Social Media Management.",
      "Next Step: Follow up and explore potential collaboration opportunities.",
    ],
  },
  {
    company: "Zain Tech", contact: "Dima", email: "dima.hazen@zaintech.com", country: "",
    notes: ["Next Step: Send company information and portfolio via email."],
  },
  {
    company: "Domotec Automation", contact: "Mohab Medhat", jobTitle: "Sales Manager", phone: "01090011336",
    followUpNextWeek: true,
    notes: ["Next Step: Contact him next week to discuss potential collaboration."],
  },
  {
    company: "Recorded Future", contact: "Abdulrahman Akajai", jobTitle: "Senior Business Development",
    phone: "+971 58 663 4001", country: "United Arab Emirates", city: "Dubai",
    tags: [EVENTS, PROD],
    notes: [
      "Company Location: Dubai.",
      "Requirements: Event Planning and Production.",
      "Next Step: Send our complete company information and portfolio via WhatsApp.",
    ],
  },
  {
    company: "Speed Tech", contact: "Moamen Mostafa",
    notes: [
      "Opportunity: He can connect us with someone from the Marketing Department.",
      "Next Step: Follow up to obtain the marketing contact.",
    ],
  },
  {
    company: "Forbes Middle East", contact: "Amani Ahmed", phone: "01025553497",
    notes: ["Next Step: Maintain communication and explore potential business opportunities."],
  },
  {
    company: "Mein Handt", contact: "Karen", phone: "01559047610",
    tags: [SMM, EVENTS, WEB, PROD, AI_CALLER],
    notes: [
      "Requirements: Social Media Management, Event Planning, Website Development, Production.",
      "Additional Discussion: Introduced our AI Caller service.",
      "Next Step: Follow up and share the relevant company information.",
    ],
  },
  {
    company: "Geerno Vation", contact: "Hala El-Badry", phone: "01005012708", priority: "URGENT",
    tags: [SMM, PROD],
    notes: ["Requirements: Social Media Management and Production.", "Next Step: Follow up and share our portfolio."],
  },
  {
    company: "Everpure", contact: "Jacky", email: "jjacobs@everpuredata.com", phone: "+27 82 778 8439",
    country: "South Africa",
    notes: ["Next Step: Send company information and portfolio via email."],
  },
  {
    company: "Brand Connection", contact: "Sara", jobTitle: "Marketing Department", phone: "01155542772",
    tags: [PROD, EVENTS, "Ramadan Campaign"],
    notes: [
      "Requirements: Production, Event Planning, and potential Ramadan campaigns.",
      "Opportunity: Potential introduction to Mr. Abdullah, the company's manager.",
      "Next Step: Follow up with Sara and request Mr. Abdullah's contact details.",
    ],
  },
  {
    company: "Alsacy Group",
    notes: [
      "Company Profile: Group operating 8 different companies.",
      "Opportunity: Potential business opportunities across multiple companies.",
      "Next Step: We were unable to meet a representative, but left our contact details and business information.",
    ],
  },
  {
    company: "Proo I Point", contact: "Mostafa", phone: "01505902794", priority: "URGENT",
    tags: ["Ramadan Campaign"],
    notes: [
      "Requirements: Ramadan-related marketing and campaign services.",
      "Next Step: Follow up to discuss their Ramadan requirements and potential collaboration.",
    ],
  },
  {
    company: "AI Robots", contact: "Yasmin", jobTitle: "Marketing Department", phone: "01208734000",
    priority: "URGENT", tags: [SMM],
    notes: ["Requirements: Social Media Management.", "Next Step: Follow up and send our portfolio."],
  },
  {
    company: "GTS", email: "marketing@gtsholding.net",
    notes: [
      "Opportunity: No marketing representative was available during the exhibition.",
      "Next Step: Send company information and portfolio via email.",
    ],
  },
  {
    company: "Cilantro", contact: "Amina", phone: "01282004272",
    notes: [
      "Opportunity: She offered to provide us with the contact details of someone from the Marketing Department.",
      "Next Step: Follow up to obtain the marketing contact.",
    ],
  },
];

async function findUser(name: string) {
  const users = await db.user.findMany({
    where: { status: "ACTIVE", firstName: { equals: name, mode: "insensitive" } },
    select: { id: true, firstName: true, lastName: true },
  });
  if (users.length !== 1) {
    throw new Error(`Expected exactly one active user named "${name}", found ${users.length}: ${JSON.stringify(users)}`);
  }
  return users[0];
}

async function main() {
  console.log(APPLY ? "MODE: APPLY" : "MODE: DRY RUN (pass --apply to write)");
  if (LEADS.length !== 31) throw new Error(`Expected 31 leads, have ${LEADS.length}`);

  const nevin = await findUser("Nevin");
  const peter = await findUser("Peter");
  console.log(`owner:     ${nevin.firstName} ${nevin.lastName} (${nevin.id})`);
  console.log(`got the #: ${peter.firstName} ${peter.lastName} (${peter.id})\n`);

  const existing = await db.lead.findMany({ select: { companyName: true } });
  const taken = new Set(existing.map((l) => l.companyName.trim().toLowerCase()));

  const last = await db.lead.findFirst({ orderBy: { createdAt: "desc" }, select: { code: true } });
  const lastNum = last?.code?.match(/(\d+)$/)?.[1];
  let next = lastNum ? parseInt(lastNum, 10) + 1 : 101;

  let created = 0;
  let skipped = 0;
  for (const r of LEADS) {
    if (taken.has(r.company.toLowerCase())) {
      console.log(`   skip  ${r.company} (already exists)`);
      skipped++;
      continue;
    }
    const code = `LEAD-${next++}`;
    console.log(`   ${code.padEnd(10)} ${r.company.padEnd(22)} ${(r.priority ?? "MEDIUM").padEnd(7)} ${r.contact ?? "-"}`);
    if (!APPLY) continue;

    const now = new Date();
    await db.$transaction(async (tx) => {
      const lead = await tx.lead.create({
        data: {
          code,
          companyName: r.company,
          contactPerson: r.contact,
          jobTitle: r.jobTitle,
          phone: r.phone,
          whatsapp: r.phone,
          email: r.email,
          country: r.country === undefined ? "Egypt" : r.country || null,
          city: r.city,
          source: "EVENT",
          priority: r.priority ?? "MEDIUM",
          stage: STAGE,
          probability: PROBABILITY,
          ownerId: nevin.id,
          sourcedById: peter.id,
          createdById: nevin.id,
          tags: r.tags ?? [],
          notes: r.notes.join("\n"),
          nextFollowUpAt: r.followUpNextWeek ? NEXT_WEEK : null,
          lastActivityAt: now,
          stageChanges: { create: { toStage: STAGE, actorId: nevin.id, changedAt: now } },
          ownerHistory: { create: { ownerId: nevin.id, assignedById: nevin.id, assignedAt: now } },
        },
        select: { id: true },
      });
      await tx.salesActivity.create({
        data: {
          leadId: lead.id, actorId: nevin.id, verb: "lead.created",
          summary: `${r.company} added to the pipeline`, createdAt: now,
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: nevin.id, action: "sales.lead.create", entity: "lead", entityId: lead.id,
          newValue: { code, companyName: r.company, ownerId: nevin.id, stage: STAGE, import: "exhibition-2026-11" },
        },
      });
    });
    created++;
  }

  console.log(`\n${APPLY ? "created" : "would create"}: ${APPLY ? created : LEADS.length - skipped}, skipped: ${skipped}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
