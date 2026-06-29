import { baseProcedure, createTRPCRouter } from '@/trpc/init'; export const invoicesRouter = createTRPCRouter({ list: baseProcedure.query(async () => { return []; }) });
