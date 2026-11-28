import { HydrateClient } from '../../trpc/server';
import createTaskAction from '../actions/create-task-actions';
import TaskForm from '../ui/task-form/task-form';

export default async function CreateTask() {
  return (
    <HydrateClient>
      <TaskForm title='Create new task:' buttonText='Create task' submitAction={createTaskAction} />
    </HydrateClient>
  );
}
