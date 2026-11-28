import styles from './task-card.module.scss';
import { Task } from '../../../types/task';
import Link from 'next/link';
import { timeStampToString } from '@/app/lib/utils';

export default function TaskCard({
  task,
}: {
  task: Task,
} ): React.ReactNode {
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.task}`}>
        <p className={`${styles.title} `}>{task.title}</p>
        <p className={`${styles.description} `}>{task.description}</p>
        <p className={`${styles.date} `}>Created: {timeStampToString(task.creationDate)}</p>
      </div>
      <div className={`${styles.buttonsContainer}`}>
        <Link className={`${styles.button}`} href={`/edit-task/${task.id}`}>Edit</Link>
        <button className={`${styles.button}`}>Delete</button>
      </div>
    </div>
  );
}
