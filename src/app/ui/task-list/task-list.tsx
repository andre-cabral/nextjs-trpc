'use client';
// the useQuery and useTRPC hooks can only be used in 
// client components

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTRPC } from '../../../trpc/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Loading from '../general/loading';
import TaskCard from '../task-card/task-card';
import styles from './task-list.module.scss'

export function TaskList() {
  const router = useRouter();
  // recovering the list created on 
  // the page component
  const trpc = useTRPC();
  const taskQuery = useQuery(
    trpc.task.list.queryOptions()
  );

  // if the task list is empty, redirect to the create task page
  // checking the taskQuery status to make sure it has loaded to
  // prevent <!DOCTYPE is not valid JSON error
  useEffect(() => {
    if (taskQuery.status === 'success' && taskQuery.data.length < 1) {
      router.push('/create-task');
    }
  }, [taskQuery.status, taskQuery.data, router]);

  const [deleteModalOpenedId, setDeleteModalOpenedId] = useState('none');

  const openModal = (id: string) => {
    setDeleteModalOpenedId(id);
  };

  const closeModal = () => {
    setDeleteModalOpenedId('none');
  }

  switch (taskQuery.status) {
    case 'pending':
      return <Loading />;
    case 'error':
      return <div>Error: {taskQuery.error.message}</div>;
    case 'success': {
      return (
        <>
          <Link className={`${styles.link}`} href="/create-task">Create new task</Link>
          <div className={`${styles.container}`}>
            {
              taskQuery.data.map( (item) => {
                return (
                  <TaskCard key={`task-id-${item.id}`} task={item} openModal={openModal} closeModal={closeModal} deleteModalOpenedId={deleteModalOpenedId} />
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
