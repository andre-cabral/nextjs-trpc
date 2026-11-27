'use client';
// these hooks can only be used in client 
// components

import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../trpc/client';

export function 
ClientGreeting() {
  const trpc = useTRPC();
  const greetingQuery = useQuery(
    trpc.hello.queryOptions({ text: 'world' })
  );

  switch (greetingQuery.status) {
    case 'pending':
      return <div>Loading...</div>;
    case 'error':
      return <div>Error: {greetingQuery.error.message}</div>;
    case 'success':
      return <div>{greetingQuery.data.greeting}</div>;
  }
}
