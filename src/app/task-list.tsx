'use client';
// these hooks can only be used in client 
// components

import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../trpc/client';

export function TaskList() {
  const trpc = useTRPC();
  const taskQuery = useQuery(
    trpc.task.list.queryOptions()
  );

  switch (taskQuery.status) {
    case 'pending':
      return <div>Loading...</div>;
    case 'error':
      return <div>Error: {taskQuery.error.message}</div>;
    case 'success':
      return taskQuery.data.map( (item) => {
        return (
          <div key={`task-id-${item.id}`}>
            {item.title}
          </div>
        );
      });
  }
}
