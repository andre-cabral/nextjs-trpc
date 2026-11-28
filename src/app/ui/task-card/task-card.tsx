import styles from './task-card.module.scss';
import { Task } from '../../../types/task';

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
      </div>
    </div>
  );
}
