import { noop } from '@tanstack/react-query';
import { getQueryClient, HydrateClient, trpc } from '../trpc/server';
import { TaskList } from './task-list';

export default async function Home() {
  await getQueryClient()
    .query(
      trpc.task.create.queryOptions({
        title: 'aaaa',
        description: 'aaaa desc',
      })
    ).catch(noop);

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
