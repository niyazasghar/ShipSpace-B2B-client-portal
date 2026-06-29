import { baseProcedure, createTRPCRouter } from '@/trpc/init'; export const approvalsRouter = createTRPCRouter({ list: baseProcedure.query(async () => { return []; }) });
