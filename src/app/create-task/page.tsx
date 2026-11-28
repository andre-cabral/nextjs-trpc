import { HydrateClient } from '../../trpc/server';
import CreateTaskForm from '../ui/create-task-form/create-task-form';

export default async function CreateTask() {

  return (
    <HydrateClient>
      <CreateTaskForm />
    </HydrateClient>
  );
}
