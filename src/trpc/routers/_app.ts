import { z } from 'zod';
import { baseProcedure, createTRPCRouter } from '../init';
import { db } from '../db';

export const appRouter = createTRPCRouter({
  task: {
      list: baseProcedure
        .query(async () => {
          // return all tasks
          const tasks = await db.task.findAll();
          return tasks;
        }),
      byId: baseProcedure
        .input(z.string())
        .query(async (opts) => {
          const { input } = opts;
          // return the task with the given ID
          const user = await db.task.findById(input);
          return user;
        }),
      create: baseProcedure
        .input(z.object({ title: z.string(), description: z.string() }))
        .query(async (opts) => {
          const { input } = opts;
          // Create a new task
          const user = await db.task.create(input);
          return user;
        }),
  },
});

// export type definition of API
export type AppRouter = typeof appRouter;
