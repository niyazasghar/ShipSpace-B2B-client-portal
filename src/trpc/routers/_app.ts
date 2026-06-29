import { createTRPCRouter } from "../init";
import { authRouter } from "@/modules/auth/server/procedures";
import { tenantsRouter } from "@/modules/tenants/server/procedures";
import { projectsRouter } from "@/modules/projects/server/procedures";
import { deliverablesRouter } from "@/modules/deliverables/server/procedures";
import { invoicesRouter } from "@/modules/invoices/server/procedures";
import { requestsRouter } from "@/modules/requests/server/procedures";
import { approvalsRouter } from "@/modules/approvals/server/procedures";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  tenants: tenantsRouter,
  projects: projectsRouter,
  deliverables: deliverablesRouter,
  invoices: invoicesRouter,
  requests: requestsRouter,
  approvals: approvalsRouter,
});

export type AppRouter = typeof appRouter;
