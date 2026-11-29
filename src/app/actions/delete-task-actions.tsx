'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache';
import { caller } from '../../trpc/server';

const deleteTaskAction = async (id: string) => {
    // using a query
    // to delete the task
    try {
      await caller.task.delete({
        id,
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error deleting task';
      
      // if an error happens, return. 
      // the return stops the function
      // and prevents the redirect
      return { error: message };
    }

    // prevents the cache from not showing the changes
    revalidatePath('/');

    // does the redirect
    redirect('/');
  };

  export default deleteTaskAction;
