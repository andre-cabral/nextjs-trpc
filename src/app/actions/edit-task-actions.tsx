'use server'
import { noop } from '@tanstack/react-query';
import { redirect } from 'next/navigation'
import { getQueryClient, trpc } from '../../trpc/server';
import { schemaWithId } from '../../types/task-zod-schema';

const editTaskAction = async (formData) => {
    const dataToValidate = Object.fromEntries(formData.entries());
    const validation = schemaWithId.safeParse(dataToValidate);

    // if the validation fails, throw an error
    if (!validation.success) {
      throw new Error(validation.error.message);
    }

    // if the validation succeds, use a query
    // to edit the task
    await getQueryClient()
    .query(
      trpc.task.edit.queryOptions({
        id: dataToValidate.idValue,
        title: dataToValidate.titleValue,
        description: dataToValidate.descriptionValue,
      })
    )
    .then(
      //if the task is edited successfully, redirect to the tasks list
      redirect('/')
    )
    .catch(noop);
  };

  export default editTaskAction;
