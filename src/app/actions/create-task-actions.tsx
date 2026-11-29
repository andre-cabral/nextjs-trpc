'use server'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache';
import { caller } from '../../trpc/server';
import { schema } from '../../types/task-zod-schema';

const createTaskAction = async (formData) => {
    const dataToValidate = Object.fromEntries(formData.entries());
    const validation = schema.safeParse(dataToValidate);

    // if the validation fails, throw an error
    if (!validation.success) {
      throw new Error(validation.error.message);
    }

    // if the validation succeds, use a query
    // to create a new task
    try {
      //doing direct with caller to prevent <!DOCTYPE JSON Error
      await caller.task.create({
        title: dataToValidate.titleValue,
        description: dataToValidate.descriptionValue,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error creating task';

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

  export default createTaskAction;
