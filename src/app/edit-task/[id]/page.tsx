import { noop } from '@tanstack/react-query';
import { redirect } from 'next/navigation'
import { getQueryClient, HydrateClient, trpc } from '../../../trpc/server';
import editTaskAction from '../../actions/edit-task-actions';
import TaskForm from '../../ui/task-form/task-form';

export default async function EditTask({
  params,
}) {
  //get the parameters from the url
  const paramsUsed = await params;

  // getting the task with the id on the url
  const taskData = await getQueryClient()
    .query(
      trpc.task.byId.queryOptions(paramsUsed.id)
    ).catch(noop);

  if (taskData?.id === '' && taskData?.title === '') {
    redirect('/');
  }
  
  return (
    <HydrateClient>
      <TaskForm defaultId={taskData?.id} defaultTitle={taskData?.title} defaultDescription={taskData?.description} title='Edit task:' buttonText='Edit' submitAction={editTaskAction} />
    </HydrateClient>
  );
}
