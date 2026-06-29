import { baseProcedure, createTRPCRouter } from '@/trpc/init'; export const projectsRouter = createTRPCRouter({ list: baseProcedure.query(async () => { return []; }) });
