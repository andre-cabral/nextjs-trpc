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
          // Create a new task
          const task = await db.task.delete(input);
          return task;
        }),
  },
});

// export type definition of API
export type AppRouter = typeof appRouter;
