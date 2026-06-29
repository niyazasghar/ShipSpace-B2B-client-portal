import { baseProcedure, createTRPCRouter } from '@/trpc/init'; export const requestsRouter = createTRPCRouter({ list: baseProcedure.query(async () => { return []; }) });
