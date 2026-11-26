# Graph Report - Tasks System la finalizma  (2026-11-26)

## Corpus Check
- 286 files · ~185,828 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1552 nodes · 5715 edges · 80 communities (64 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 43 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e1af685a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- api.ts
- task-board.tsx
- job-description/route.ts
- requireUser
- activity/route.ts
- avatar/route.ts
- skeleton.tsx
- command-palette.tsx
- sales-bits.tsx
- apiSend
- ApiError
- dependencies
- requirePermission
- fetcher.ts
- sales-schemas.ts
- rbac.ts
- toErrorResponse
- compilerOptions
- auth.ts
- canViewTask
- scripts
- devDependencies
- Extraction Subagent Prompt
- timezone.ts
- Effective Permissions Formula
- task-detail.tsx
- activity-report.tsx
- Tasks API Endpoints
- applySqlFile
- graphify Pipeline
- Part B Semantic Extraction
- department-detail-client.tsx
- notifications.tsx
- Graphify Query Traversal Flow
- ASSIGNMENT_MATRIX
- eotm.ts
- Incremental Update Flow
- Approval Routing Chain
- team-performance.tsx
- Elenor OS — Internal Operations Platform
- RBAC & Authorization Model
- team/feedback/route.ts
- Step 4 Build Cluster Analyze
- package.json
- backfill-timezone.ts
- normalize-deadlines.ts
- job-description-client.tsx
- departments/route.ts
- save-result Feedback Loop
- button.tsx
- Step 2 Detect Files
- backfill-task-workers.ts
- reset-to-ceo.ts
- Notification Badge Icon (72px)
- EOTM & Analytics Endpoints
- update-working-hours.ts
- utils.ts
- Notification Polling (WebSocket-ready)
- theme-provider.tsx
- unbump-request-values.ts
- next.config.mjs
- framer-motion
- clients/[id]/route.ts
- react-dom
- sonner
- date-fns
- postcss.config.mjs
- tailwind.config.ts
- next
- zustand
- recharts
- apiGet
- cn
- @tanstack/react-table
- import-exhibition-leads.ts
- seed.ts
- cmdk
- dashboard-client.tsx

## God Nodes (most connected - your core abstractions)
1. `toErrorResponse()` - 212 edges
2. `requireUser()` - 186 edges
3. `audit()` - 117 edges
4. `db` - 95 edges
5. `apiGet()` - 93 edges
6. `apiSend()` - 93 edges
7. `can()` - 72 edges
8. `requireSalesModule()` - 65 edges
9. `cn()` - 65 edges
10. `ApiError` - 63 edges

## Surprising Connections (you probably didn't know these)
- `AuditLog model` --semantically_similar_to--> `Graphify Knowledge Graph Workflow`  [AMBIGUOUS] [semantically similar]
  docs/DATA-MODEL.md → CLAUDE.md
- `Elenor OS — Internal Operations Platform` --references--> `Data Model (ERD)`  [EXTRACTED]
  README.md → docs/DATA-MODEL.md
- `Cross-Repo Graph Merge` --semantically_similar_to--> `build_merge Replace-on-Re-extract`  [INFERRED] [semantically similar]
  .claude/skills/graphify/references/github-and-merge.md → .claude/skills/graphify/references/update.md
- `Elenor OS — Internal Operations Platform` --references--> `API Reference (/api)`  [EXTRACTED]
  README.md → docs/API.md
- `API Error Contract (400/401/403/404/409/422)` --semantically_similar_to--> `Security Model (bcrypt, JWT, RBAC, audit)`  [INFERRED] [semantically similar]
  docs/API.md → docs/DEPLOYMENT.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Authentication & Session Flow** — docs_api_auth_endpoints, docs_architecture_edge_middleware, docs_architecture_getsessionuser, docs_data_model_refreshtoken, docs_architecture_authentication_flow [EXTRACTED 1.00]
- **Authorization Enforcement Layer** — docs_rbac_effective_permissions, docs_rbac_requirepermission, docs_rbac_usecan, docs_rbac_role_permission_matrix, docs_data_model_userpermission, docs_rbac_super_admin_roles [EXTRACTED 1.00]
- **Detect to Extract to Build Pipeline Flow** — _claude_skills_graphify_skill_detect_step, _claude_skills_graphify_skill_ast_structural_extraction, _claude_skills_graphify_skill_semantic_extraction, _claude_skills_graphify_skill_ast_semantic_merge, _claude_skills_graphify_skill_build_cluster_analyze, _claude_skills_graphify_skill_community_labeling [EXTRACTED 1.00]
- **Job Description Lifecycle** — docs_api_job_descriptions_api, docs_api_jobdescriptionscope, docs_data_model_job_description_models, docs_data_model_jobdescriptionfile_split, docs_rbac_job_description_visibility [EXTRACTED 1.00]
- **Graph Integrity and Data-Loss Guards** — _claude_skills_graphify_skill_empty_graph_guard, _claude_skills_graphify_skill_shrink_guard, _claude_skills_graphify_skill_graph_health_check, _claude_skills_graphify_skill_manifest_stamping, _claude_skills_graphify_references_update_prune_sources, _claude_skills_graphify_references_extraction_spec_source_file_rule [INFERRED 0.85]
- **Incremental Rebuild Trigger Mechanisms** — _claude_skills_graphify_references_update_incremental_update, _claude_skills_graphify_references_add_watch_watch_mode, _claude_skills_graphify_references_hooks_post_commit_hook, _claude_skills_graphify_references_update_code_only_shortcut, _claude_skills_graphify_references_add_watch_graphify_add [INFERRED 0.85]

## Communities (80 total, 16 thin omitted)

### Community 0 - "api.ts"
Cohesion: 0.12
Nodes (17): POST(), POST(), GET(), POST(), GET(), POST(), schema, POST() (+9 more)

### Community 1 - "task-board.tsx"
Cohesion: 0.17
Nodes (21): DashboardClient(), CalendarView(), KanbanView(), ListView(), TableView(), DeadlinePill(), isCodeRef(), StatusDot() (+13 more)

### Community 2 - "job-description/route.ts"
Cohesion: 0.14
Nodes (23): GET(), loadEmployee(), POST(), createSchema, POST(), GET(), GET(), RFC-5987 (+15 more)

### Community 3 - "requireUser"
Cohesion: 0.08
Nodes (82): GET(), userPick, DELETE(), GET(), loadAttachment(), requireVisibleParent(), RFC-5987, ParentKey (+74 more)

### Community 4 - "activity/route.ts"
Cohesion: 0.08
Nodes (48): RFC-4180, authorPick, createSchema, GET(), GET(), userPick, GET(), userPick (+40 more)

### Community 5 - "avatar/route.ts"
Cohesion: 0.27
Nodes (11): DELETE(), GET(), POST(), requireAvatarAccess(), ACCEPTED_AVATAR_TYPES, readAvatarField(), removeAvatar(), saveAvatar() (+3 more)

### Community 6 - "skeleton.tsx"
Cohesion: 0.06
Nodes (5): AnalyticsClient(), EmployeeProfile(), PageContainer(), PageHeader(), Skeleton()

### Community 7 - "command-palette.tsx"
Cohesion: 0.18
Nodes (13): useCanSeeSalesModule(), AppShell(), ACTIONS, CommandPalette(), HIT_META, HIT_ORDER, matches(), SearchHit (+5 more)

### Community 8 - "sales-bits.tsx"
Cohesion: 0.09
Nodes (53): ActivityRow, ClientRow, SalesClientsClient(), BriefRow, FeedbackRow, OverviewTab(), LeadDetailCard(), LeadTable() (+45 more)

### Community 9 - "apiSend"
Cohesion: 0.07
Nodes (32): EditClientDialog(), DepartmentsClient(), EditDepartmentDialog(), AvatarPickerButton(), DeactivateDialog(), EditEmployeeDialog(), Employee, ResetPasswordDialog() (+24 more)

### Community 10 - "ApiError"
Cohesion: 0.09
Nodes (32): cfgSchema, PATCH(), POST(), proSchema, schema, GET(), PATCH(), schema (+24 more)

### Community 11 - "dependencies"
Cohesion: 0.06
Nodes (31): @auth/prisma-adapter, bcryptjs, class-variance-authority, clsx, @hookform/resolvers, jose, lucide-react, dependencies (+23 more)

### Community 12 - "requirePermission"
Cohesion: 0.13
Nodes (16): db, GET(), DELETE(), POST(), schema, GET(), PATCH(), schema (+8 more)

### Community 13 - "fetcher.ts"
Cohesion: 0.14
Nodes (35): FormValues, schema, STATUSES, ConvertIdeaDialog(), IdeaDialog(), IdeaRow, MeetingOption, ConvertDialog() (+27 more)

### Community 14 - "sales-schemas.ts"
Cohesion: 0.05
Nodes (40): briefSchema, commentSchema, COMPANY_SIZES, convertSchema, DECISION_TIMELINES, factor5, feedbackPatchSchema, feedbackSchema (+32 more)

### Community 15 - "rbac.ts"
Cohesion: 0.06
Nodes (86): GET(), DELETE(), loadIdea(), PATCH(), POST(), userPick, GET(), SearchHit (+78 more)

### Community 16 - "toErrorResponse"
Cohesion: 0.16
Nodes (15): GET(), DELETE(), PATCH(), schema, DELETE(), GET(), PATCH(), schema (+7 more)

### Community 17 - "compilerOptions"
Cohesion: 0.07
Nodes (26): dom, dom.iterable, esnext, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts, **/*.tsx (+18 more)

### Community 18 - "auth.ts"
Cohesion: 0.08
Nodes (35): POST(), schema, POST(), schema, POST(), GET(), POST(), GET() (+27 more)

### Community 19 - "canViewTask"
Cohesion: 0.15
Nodes (18): DELETE(), GET(), loadAttachment(), GET(), POST(), createSchema, DELETE(), PATCH() (+10 more)

### Community 20 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:backfill-workers, db:migrate, db:normalize-deadlines, db:push, db:reset-ceo, db:seed (+10 more)

### Community 21 - "devDependencies"
Cohesion: 0.07
Nodes (29): autoprefixer, eslint, eslint-config-next, devDependencies, autoprefixer, eslint, eslint-config-next, postcss (+21 more)

### Community 22 - "Extraction Subagent Prompt"
Cohesion: 0.18
Nodes (14): Discrete Confidence Score Rubric, DEEP_MODE Aggressive Inference, Extraction Subagent Prompt, Hyperedge Extraction Rule, Node ID Format Rule, semantically_similar_to Edge Rule, Verbatim source_file Rule, build_merge Replace-on-Re-extract (+6 more)

### Community 23 - "timezone.ts"
Cohesion: 0.09
Nodes (35): GET(), DELETE(), GET(), OPEN, PATCH(), updateSchema, GET(), POST() (+27 more)

### Community 24 - "Effective Permissions Formula"
Cohesion: 0.20
Nodes (12): Auth Endpoints (login, logout, refresh, me), Authentication Flow (JWT + Rotating Refresh), getSessionUser(), State Management (TanStack Query + Session Context), Identity, Org & RBAC Domain, RefreshToken model, UserPermission override (ALLOW/DENY), Soft Deletes (deactivate, revoke tokens) (+4 more)

### Community 25 - "task-detail.tsx"
Cohesion: 0.17
Nodes (9): TaskBoard(), formatBytes(), Panel(), TaskDetail(), APPROVAL_STATUS, DIRECTLY_SETTABLE_STATUSES, REWORK_STATUS, SUBMITTABLE_FROM (+1 more)

### Community 26 - "activity-report.tsx"
Cohesion: 0.05
Nodes (64): COLUMNS, PersonRow, Report(), ReportData, ReportsClient(), ActivityData, ActivityReport(), COLUMNS (+56 more)

### Community 27 - "Tasks API Endpoints"
Cohesion: 0.22
Nodes (11): Graphify Knowledge Graph Workflow, API Reference (/api), API Error Contract (400/401/403/404/409/422), Auto Task Code (ELN-###), Tasks API Endpoints, Zod Body Validation, Edge Auth Middleware, Write Request Lifecycle (+3 more)

### Community 28 - "applySqlFile"
Cohesion: 0.27
Nodes (8): applySqlFile(), splitSqlStatements(), APPLY, db, main(), db, main(), SQL_FILES

### Community 29 - "graphify Pipeline"
Cohesion: 0.24
Nodes (10): graphify Slash Command Trigger, Optional Export Flags, FalkorDB Cypher Export, Graphify MCP Stdio Server, Neo4j Cypher Export, Agent-Crawlable Wiki Export, Native CLAUDE.md Integration, Find-GraphifyPython (+2 more)

### Community 30 - "Part B Semantic Extraction"
Cohesion: 0.24
Nodes (10): Step B3 Chunk Collection and Merge, Corpus Size Gate, Gemini Semantic Backend, General-Purpose Subagent Requirement, Manifest Stamping, No API Key Required Policy, Parallel Subagent Dispatch, Prompt-Attributed Cache Keying (+2 more)

### Community 31 - "department-detail-client.tsx"
Cohesion: 0.20
Nodes (8): DepartmentDetailClient(), DepartmentResponse, Member, MemberRow(), Person, Stat(), PriorityFlag(), StatusBadge()

### Community 32 - "notifications.tsx"
Cohesion: 0.29
Nodes (8): FEED_KEY, Notif, NotifFeed, NotificationBell(), isSupported(), PushState, urlBase64ToUint8Array(), usePush()

### Community 33 - "Graphify Query Traversal Flow"
Cohesion: 0.25
Nodes (9): Cross-Repo Graph Merge, GitHub Repo Clone, Monorepo Output Clobber Avoidance, BFS and DFS Traversal Modes, Constrained Query Expansion, Inline NetworkX Traversal Fallback, Graphify Query Traversal Flow, Token Budget Truncation (+1 more)

### Community 34 - "ASSIGNMENT_MATRIX"
Cohesion: 0.25
Nodes (9): Job Descriptions API, jobDescriptionScope(), JobDescription Model Family, JobDescriptionFile Blob Split, ASSIGNABLE_DEPARTMENTS carve-out, ASSIGNMENT_MATRIX, canAssignTo(), Job Description Visibility Scopes (+1 more)

### Community 35 - "eotm.ts"
Cohesion: 0.40
Nodes (7): GET(), computeScores(), currentPeriod(), getConfig(), recomputeAndStore(), ScoreBreakdown, deadlineDueBy()

### Community 36 - "Incremental Update Flow"
Cohesion: 0.32
Nodes (8): Watcher Debounce, graphify add URL Ingest, Watch Mode Auto-Rebuild, God-Node Derived Whisper Domain Hint, Whisper Video/Audio Transcription, Code-Only Change Shortcut, Graph Diff After Update, Incremental Update Flow

### Community 37 - "Approval Routing Chain"
Cohesion: 0.25
Nodes (8): Leave / Permission / Resignation / Approvals Endpoints, ApprovalStep (generic approval engine table), Data Model (ERD), Prisma Enum Catalog, Testing Strategy (Vitest, Playwright, tsc), Approval Routing Chain, Permission Catalog (groups), Role → Permission Matrix

### Community 38 - "team-performance.tsx"
Cohesion: 0.07
Nodes (25): COMPONENTS, EotmClient(), OverrideDialog(), PickAnyDialog(), WeightsDialog(), LeaveClient(), CommentsTab(), SettingsClient() (+17 more)

### Community 39 - "Elenor OS — Internal Operations Platform"
Cohesion: 0.38
Nodes (7): Next.js App Router (RSC + Route Handlers), Elenor OS Architecture Overview, Source Folder Structure (src/app, src/components, src/lib), Deployment, Security, Testing & Roadmap, Cyan Design System, Elenor OS — Internal Operations Platform, Tech Stack (Next.js 15, TypeScript, Prisma, PostgreSQL)

### Community 40 - "RBAC & Authorization Model"
Cohesion: 0.29
Nodes (7): Production Hardening Checklist, Serverless DB Retry-with-Backoff, Vercel + Neon Deployment, RBAC & Authorization Model, Role Hierarchy (levels 0-4), NPM Scripts (db:push, db:seed, db:migrate), Seeded Local Development Accounts

### Community 41 - "team/feedback/route.ts"
Cohesion: 0.38
Nodes (6): feedbackSchema, GET(), personPick, POST(), requireTeamViewer(), text

### Community 42 - "Step 4 Build Cluster Analyze"
Cohesion: 0.47
Nodes (6): cluster-only Re-clustering, Step 4 Build Cluster Analyze, Step 5 Community Labeling, Empty Graph Guard, PowerShell Scrolling / graspologic ANSI Issue, Graph Shrink Guard

### Community 43 - "package.json"
Cohesion: 0.33
Nodes (5): name, prisma, seed, private, version

### Community 44 - "backfill-timezone.ts"
Cohesion: 0.40
Nodes (5): APPLY, corrected(), db, main(), TARGETS

### Community 45 - "normalize-deadlines.ts"
Cohesion: 0.47
Nodes (5): APPLY, db, isUtcMidnight(), main(), toLocalMidnight()

### Community 46 - "job-description-client.tsx"
Cohesion: 0.16
Nodes (15): JobDescriptionClient(), MyJobDescription(), PdfViewer(), STATUS_META, Tab, TeamRoster(), formatBytes(), JobDescriptionUpload() (+7 more)

### Community 47 - "departments/route.ts"
Cohesion: 0.40
Nodes (4): GET(), POST(), schema, DEPARTMENT_HEAD_ROLES

### Community 48 - "save-result Feedback Loop"
Cohesion: 0.50
Nodes (5): Post-Commit Auto-Rebuild Hook, graphify explain Node Explanation, graphify path Shortest Path, save-result Feedback Loop, Work Memory and LESSONS.md Reflections

### Community 49 - "button.tsx"
Cohesion: 0.12
Nodes (26): ApprovalsClient(), ApprovalsData, CLIENT_CONTACT_FIELDS, CLIENT_FIELDS, STATUS, COLORS, Dept, Leave (+18 more)

### Community 50 - "Step 2 Detect Files"
Cohesion: 0.50
Nodes (4): Token Reduction Benchmark, Calls Edge Direction and Same-Language Rule, Part A AST Structural Extraction, Step 2 Detect Files

### Community 53 - "Notification Badge Icon (72px)"
Cohesion: 0.67
Nodes (4): Notification Badge Icon (72px), Monochrome Silhouette Badge Mark, Notification Icon (192px), PWA Push Notification Asset Set

### Community 54 - "EOTM & Analytics Endpoints"
Cohesion: 0.67
Nodes (3): EOTM & Analytics Endpoints, EOTM Models (EotmConfig, EotmScore, EotmWinner), Bounded Concurrency for EOTM Aggregation

### Community 56 - "utils.ts"
Cohesion: 0.12
Nodes (23): AchievementsTab(), OverviewTab(), WarningsTab(), LeaveForm(), PermissionsClient(), EditProjectButton(), PROJECT_STATUS, ProjectDetail() (+15 more)

### Community 58 - "theme-provider.tsx"
Cohesion: 0.24
Nodes (6): inter, metadata, Providers(), Theme, ThemeContext, ThemeProvider()

### Community 59 - "unbump-request-values.ts"
Cohesion: 0.40
Nodes (3): APPLY, beforeArg, db

### Community 62 - "clients/[id]/route.ts"
Cohesion: 0.17
Nodes (14): DELETE(), GET(), PATCH(), updateSchema, GET(), POST(), schema, GET() (+6 more)

### Community 73 - "apiGet"
Cohesion: 0.08
Nodes (47): ACTION_COLOR, AuditClient(), colorFor(), ClientsClient(), CreateEmployeeDialog(), Dept, Employee, EmployeesClient() (+39 more)

### Community 74 - "cn"
Cohesion: 0.16
Nodes (22): CardDescription, CardFooter, CalendarGrid(), compose(), DatePicker(), DeadlinePicker(), decompose(), formatTimeLabel() (+14 more)

### Community 76 - "import-exhibition-leads.ts"
Cohesion: 0.25
Nodes (8): APPLY, db, findUser(), LEADS, main(), NEXT_WEEK, Row, STAGE

### Community 77 - "seed.ts"
Cohesion: 0.67
Nodes (3): db, main(), seedPolicies()

### Community 80 - "dashboard-client.tsx"
Cohesion: 0.28
Nodes (8): axisStyle, DeptBar(), StatusDonut(), TrendArea(), CardContent, CardHeader, CardTitle, PRIORITY_META

## Ambiguous Edges - Review These
- `AuditLog model` → `Graphify Knowledge Graph Workflow`  [AMBIGUOUS]
  CLAUDE.md · relation: semantically_similar_to

## Knowledge Gaps
- **371 isolated node(s):** `nextConfig`, `name`, `version`, `private`, `dev` (+366 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `AuditLog model` and `Graphify Knowledge Graph Workflow`?**
  _Edge tagged AMBIGUOUS (relation: semantically_similar_to) - confidence is low._
- **Why does `toErrorResponse()` connect `toErrorResponse` to `api.ts`, `job-description/route.ts`, `eotm.ts`, `requireUser`, `avatar/route.ts`, `activity/route.ts`, `team/feedback/route.ts`, `ApiError`, `requirePermission`, `rbac.ts`, `departments/route.ts`, `auth.ts`, `canViewTask`, `timezone.ts`, `clients/[id]/route.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `requireUser()` connect `requireUser` to `api.ts`, `job-description/route.ts`, `eotm.ts`, `activity/route.ts`, `avatar/route.ts`, `team/feedback/route.ts`, `ApiError`, `requirePermission`, `rbac.ts`, `departments/route.ts`, `toErrorResponse`, `auth.ts`, `canViewTask`, `timezone.ts`, `clients/[id]/route.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Why does `db` connect `api.ts` to `job-description/route.ts`, `eotm.ts`, `requireUser`, `avatar/route.ts`, `activity/route.ts`, `skeleton.tsx`, `team/feedback/route.ts`, `ApiError`, `requirePermission`, `rbac.ts`, `departments/route.ts`, `toErrorResponse`, `auth.ts`, `canViewTask`, `timezone.ts`, `clients/[id]/route.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `nextConfig`, `name`, `version` to the rest of the system?**
  _371 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `api.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._
- **Should `job-description/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13756613756613756 - nodes in this community are weakly interconnected._