import { Task } from '../types/task';

// imaginary database
const tasks: Task[] = [];

// database procedures
export const db = {
  task: {
    findAll: async () => tasks,
    findById: async (id: string) => tasks.find((task) => task.id === id),
    create: async (data: { 
      title: string,
      description: string,
    }) => {
      const newTask = { 
        id: String(tasks.length + 1),
        ...data,
        creationDate: Date.now(),
      };
      tasks.push(newTask);
      return newTask;
    },
  },
};
