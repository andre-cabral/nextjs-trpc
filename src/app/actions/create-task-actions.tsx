'use server'
import { noop } from '@tanstack/react-query';
import { redirect } from 'next/navigation'
import { getQueryClient, trpc } from '../../trpc/server';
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
    await getQueryClient()
    .query(
      trpc.task.create.queryOptions({
        title: dataToValidate.titleValue,
        description: dataToValidate.descriptionValue,
      })
    )
    .then(
      //if the task is created successfully, redirect to the tasks list
      redirect('/')
    )
    .catch(noop);
  };

  export default createTaskAction;
