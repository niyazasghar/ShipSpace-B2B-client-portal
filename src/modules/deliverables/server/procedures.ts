import { baseProcedure, createTRPCRouter } from '@/trpc/init'; export const deliverablesRouter = createTRPCRouter({ list: baseProcedure.query(async () => { return []; }) });
