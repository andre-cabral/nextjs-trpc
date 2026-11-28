'use client';
// these hooks can only be used in client 
// components

import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../../../trpc/client';
import Loading from '../general/loading';
import TaskCard from '../task-card/task-card';

export function TaskList() {
  // recovering the list created on 
  // the page component
  const trpc = useTRPC();
  const taskQuery = useQuery(
    trpc.task.list.queryOptions()
  );

  switch (taskQuery.status) {
    case 'pending':
      return <Loading />;
    case 'error':
      return <div>Error: {taskQuery.error.message}</div>;
    case 'success':
      return taskQuery.data.map( (item) => {
        return (
          <TaskCard key={`task-id-${item.id}`} task={item} />
        );
      });
  }
}
