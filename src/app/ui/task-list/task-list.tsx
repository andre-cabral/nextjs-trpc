'use client';
// the useQuery and useTRPC hooks can only be used in 
// client components

import { useState, useEffect, useRef } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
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

  // invisible element to check if the user reached the bottom of the page
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const {
    data,
    status,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    fetchStatus,
    isFetching,
  } = useInfiniteQuery(
    trpc.task.getInfiniteTasks.infiniteQueryOptions(
      { limit: 10 },
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      }
    )
  );

  // turn all data pages of into a single array to show on the screen
  const tasks = data?.pages.flatMap((page) => page.items) ?? [];

  // fetch another page when the invisible element is on the view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = loadMoreRef.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [status, hasNextPage, isFetchingNextPage, fetchNextPage]);


  const [deleteModalOpenedId, setDeleteModalOpenedId] = useState('none');

  const openModal = (id: string) => {
    setDeleteModalOpenedId(id);
  };

  const closeModal = () => {
    setDeleteModalOpenedId('none');
  }

  switch (status) {
    case 'pending':
      return <Loading />;
    case 'error':
      return <div>Error: {error.message}</div>;
    case 'success': {
      return (
        <>
          <Link className={`${styles.link}`} href="/create-task">Create new task</Link>
          <div className={`${styles.container}`}>
            {
              status === 'success' && !isFetching && fetchStatus === 'idle' && tasks.length < 1 && 
              <p className={`${styles.notask}`}>No task found. Create a new task to start.</p>
            }
            {
              tasks.map( (item) => {
                return (
                  <TaskCard key={`task-id-${item.id}`} task={item} openModal={openModal} closeModal={closeModal} deleteModalOpenedId={deleteModalOpenedId} />
                );
              })
            }
          </div>

          { /* invisible element to check the scroll on the end of the page */}
          <div ref={loadMoreRef} className={`${styles.invisible}`}>
            {isFetchingNextPage && <Loading />}
          </div>
        </>
      );
      ;
    }
  }
}
