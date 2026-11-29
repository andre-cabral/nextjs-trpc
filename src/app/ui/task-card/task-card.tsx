import { useState, useEffect } from 'react';
import styles from './task-card.module.scss';
import { Task } from '../../../types/task';
import Loading from '../general/loading';
import DeleteTaskModal from '../delete-task-modal/delete-task-modal';
import Link from 'next/link';
import { timeStampToString } from '@/app/lib/utils';

export default function TaskCard({
  task,
  openModal,
  closeModal,
  deleteModalOpenedId,
}: {
  task: Task,
  openModal: (id: string) => void,
  closeModal: () => void,
  deleteModalOpenedId: string,
} ): React.ReactNode {

  // effect that is executed when the page has finished loading
  // and set the state that controls it
  // useful here to make sure the page is completely loaded before 
  // showing the action buttons that only work with the page fully loaded
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);
  
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.task}`}>
        <p className={`${styles.title} `}>{task.title}</p>
        <p className={`${styles.description} `}>{task.description}</p>
        <p className={`${styles.date} `}>Created: {timeStampToString(task.creationDate)}</p>
      </div>
      {!isLoaded && <Loading />}
      {
        isLoaded &&
        <div className={`${styles.buttonsContainer}`}>
          <Link className={`${styles.button}`} href={`/edit-task/${task.id}`}>Edit</Link>
          <button className={`${styles.button}`} onClick={() => openModal(task.id)}>Delete</button>
        </div>
      }
      <DeleteTaskModal task={task} deleteModalOpenedId={deleteModalOpenedId} closeModal={closeModal} />
    </div>
  );
}
