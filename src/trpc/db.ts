import { Task } from '../types/task';

// imaginary database
const globalForDb = globalThis as unknown as {
  tasks?: Task[];
};

// using the global to prevent the list from returning
// empty sometimes with the pagination (findMany)
const tasks: Task[] = globalForDb.tasks ?? [];
globalForDb.tasks = tasks;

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
        // instead of removing from the array we empty the object, including
        // the id. this is because we use tasks.length to get the new tasks
        // ids, so we can't make the array smaller or we will have problems
        // with the ids.
        tasks[idIndex] = emptyTask;
        return tasks[idIndex];
      } else {
        throw new Error('No task with the requested id was found.');
      }
    },
    findMany: async (data: {
      take,
      cursor,
    }) => {
      // filtering the deleted tasks (that are empty on the array)
      const validTasks = tasks.filter((task) => task.id !== '');

      // getting the start index, of the cursor
      let startIndex = 0;
      if (data.cursor?.id) {
        const cursorIndex = validTasks.findIndex((t) => t.id === data.cursor.id);
        if (cursorIndex !== -1) {
          startIndex = cursorIndex;
        }
      }

      // return the tasks on the selected interval
      return validTasks.slice(startIndex, startIndex + data.take);
    },
  },
};
