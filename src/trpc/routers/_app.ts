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
          const task = await db.task.findById(input);
          return task;
        }),
      create: baseProcedure
        .input(z.object({ title: z.string(), description: z.string() }))
        .query(async (opts) => {
          const { input } = opts;
          // Create a new task
          const task = await db.task.create(input);
          return task;
        }),
      edit: baseProcedure
        .input(z.object({ id: z.string(), title: z.string(), description: z.string() }))
        .query(async (opts) => {
          const { input } = opts;
          // Edit a task
          const task = await db.task.edit(input);
          return task;
        }),
      delete: baseProcedure
        .input(z.object({ id: z.string() }))
        .query(async (opts) => {
          const { input } = opts;
          // delete the task
          const task = await db.task.delete(input);
          return task;
        }),
      getInfiniteTasks: baseProcedure
        .input(
          z.object({
            limit: z.number().min(1).max(50).default(10),
            cursor: z.string().nullish(),
          })
        )
        .query(async ({ input }) => {
          const { limit, cursor } = input;

          // the take gets limit + 1 to check if there is more elements
          // and if there are, it indicates we have more pages
          const items = await db.task.findMany({
            take: limit + 1,
            cursor: cursor ? { id: cursor } : undefined,
          });

          // here we remove the extra item that checks the next page
          // and adds its value the the next cursor variable.
          let nextCursor: typeof cursor | undefined = undefined;
          if (items.length > limit) {
            const nextItem = items.pop();
            nextCursor = nextItem?.id;
          }

          return {
            items,
            nextCursor,
          };
        }),
  },
});

// export type definition of API
export type AppRouter = typeof appRouter;
