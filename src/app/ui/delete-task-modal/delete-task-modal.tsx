import { useState } from 'react';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import styles from './delete-task-modal.module.scss';
import { Task } from '../../../types/task';
import deleteTaskAction from '@/app/actions/delete-task-actions';
import { timeStampToString } from '@/app/lib/utils';

export default function DeleteTaskModal({
  task,
  deleteModalOpenedId,
  closeModal,
}: {
  task: Task,
  deleteModalOpenedId: string,
  closeModal: () => void,
} ): React.ReactNode {

  // using the state to show errors
  const [error, setError] = useState(null);

  const [deleting, setDeleting] = useState(false);

  const deleteTask = async () => {
    setDeleting(true);
    try {
      const result = await deleteTaskAction(task.id);

      // if an error happens inside the deleteTaskAction it doesnt
      // triggers the catch on this file, it just returns a result with
      // the error message, so we also need this error message
      if (result?.error) {
        setError(result.error);
      }
    } catch (err) {
      // prevent the NEXT_REDIRECT error
      if (isRedirectError(err)) throw err;
      setError(err.message);
    }
    
    setDeleting(false);
  }

  return (
    <div className={`${task.id === deleteModalOpenedId ? styles.background : styles.hide}`}>
      <div className={`${styles.container}`}>
        <div className={`${styles.task}`}>
          <p className={`${styles.title} `}>Delete the following task?</p>
          <p className={`${styles.text} `}>{task.title}</p>
          <p className={`${styles.text} `}>{task.description}</p>
          <p className={`${styles.date} `}>Created: {timeStampToString(task.creationDate)}</p>
        </div>
        <div className={`${styles.buttonsContainer}`}>
          <button disabled={deleting} className={`${styles.button}`} onClick={deleteTask}>Yes</button>
          <button disabled={deleting} className={`${styles.button}`} onClick={closeModal}>No</button>
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
  );
}
