import { Task } from '../types/task';

// imaginary database
const tasks: Task[] = [];

// database procedures
export const db = {
  task: {
    findAll: async () => tasks.filter((task => task.id !== '')),
    findById: async (id: string) => tasks.find((task) => task.id === id) || 
      {
        id: '',
        title: '',
        description: '',
        creationDate: 0,
      },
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
    edit: async (data: {
      id: string,
      title: string,
      description: string,
    }) => {
      let idIndex;
      let creationDate;
      tasks.forEach((item, index) => {
        if (item.id === data.id) {
          idIndex = index;
          creationDate = item.creationDate;
        }
      });
      if (idIndex !== undefined) {
        const updatedTask : Task = {
          id: data.id,
          title: data.title,
          description: data.description,
          creationDate
        }
        tasks[idIndex] = updatedTask;

        return tasks[idIndex];
      } else {
        throw new Error('No task with the requested id was found.');
      }
    },
    delete: async (data: {
      id: string,
    }) => {
      const emptyTask : Task = {
        id: '',
        title: '',
        description: '',
        creationDate: 0,
      }

      let idIndex;
      tasks.forEach((item, index) => {
        if (item.id === data.id) {
          idIndex = index;
        }
      });
      if(idIndex !== undefined) {
        tasks[idIndex] = emptyTask;
        return tasks[idIndex];
      } else {
        throw new Error('No task with the requested id was found.');
      }
    },
  },
};
