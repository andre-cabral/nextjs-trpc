import { noop } from '@tanstack/react-query';
import { getQueryClient, HydrateClient, trpc } from '../trpc/server';
import { TaskList } from './ui/task-list/task-list';

export default async function Home() {
  // getting a list with part of the tasks.
  // gets according to the infinite scroll pages loaded.
  await getQueryClient()
    .infiniteQuery(
      trpc.task.getInfiniteTasks.infiniteQueryOptions(
        { limit: 10 },
        {
          getNextPageParam: (lastPage) => lastPage.nextCursor,
        }
      )
    )

  return (
    <HydrateClient>
      <TaskList />
    </HydrateClient>
  );
}
