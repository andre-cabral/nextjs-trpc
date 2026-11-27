import { noop } from '@tanstack/react-query';
import { getQueryClient, HydrateClient, trpc } from '../trpc/server';
import { ClientGreeting } from './client-greeting';

export default async function Home() {
  await getQueryClient().query(trpc.hello.queryOptions({ text: 'world' })).catch(noop);

  return (
    <HydrateClient>
      <ClientGreeting />
    </HydrateClient>
  );
}
