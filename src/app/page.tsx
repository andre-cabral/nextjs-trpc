import { noop } from '@tanstack/react-query';
import { getQueryClient, HydrateClient, trpc } from '../trpc/server';
import { TaskList } from './ui/task-list/task-list';

export default async function Home() {
  // getting a list with all the tasks
  await getQueryClient()
    .query(
      trpc.task.list.queryOptions()
    ).catch(noop);

  return (
    <HydrateClient>
      
      <TaskList />
    </HydrateClient>
  );
}
