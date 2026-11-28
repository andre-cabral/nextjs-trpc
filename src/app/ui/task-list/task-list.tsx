'use client';
// the useQuery and useTRPC hooks can only be used in 
// client components

import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../../../trpc/client';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Loading from '../general/loading';
import TaskCard from '../task-card/task-card';
import styles from './task-list.module.scss'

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
    case 'success': {
      // if the task list is empty, redirect to the create task page
      if (taskQuery.data.length < 1) {
        redirect('/create-task');
      }

      return (
        <>
          <Link className={`${styles.link}`} href="/create-task">Create new task</Link>
          <div className={`${styles.container}`}>
            {
              taskQuery.data.map( (item) => {
                return (
                  <TaskCard key={`task-id-${item.id}`} task={item} />
                );
              })
            }
          </div>
        </>
      );
      ;
    }
  }
}
