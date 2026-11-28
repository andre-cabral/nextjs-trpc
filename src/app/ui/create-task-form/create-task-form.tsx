'use client'
import { useState } from 'react';
import Form from 'next/form';
import Link from 'next/link';
import createTaskAction from '../../actions/create-task-actions';
import { schema } from '../../../types/task-zod-schema';
import Loading from '../general/loading';
import styles from './create-task-form.module.scss';

export default function CreateTaskForm() {

  //using the state to show errors
  const [error, setError] = useState(null);
  const [isValid, setIsValid] = useState(false);
  const [isCreatingTask, setIsCreatingTask] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      setIsCreatingTask(true);
      const result = await createTaskAction(formData);
    } catch (err) {
      setIsCreatingTask(false);
      setError(err.message);
    }
  };

  // function to check if the form is valid to make the button active
  const checkIsFormValid = (formElement) => {
    const formData = new FormData(formElement);
    
    const dataToValidate = Object.fromEntries(formData.entries());
    const validation = schema.safeParse(dataToValidate);
    
    setIsValid(validation.success);
  }

  return (
    <>
      <Link className={`${styles.link}`} href="/">Return to the tasks list</Link>
      <Form className={`${styles.form}`} action={handleSubmit} onChange={(e) => checkIsFormValid(e.currentTarget)}>
        
        <h1 className={`${styles.title}`}>Create new task:</h1>

        <div className={`${styles.container}`}>
          <label htmlFor="titleValue">Title:</label>
          <input className={`${styles.value}`} name="titleValue" id="titleValue" />
        </div>

        <div className={`${styles.container}`}>
          <label htmlFor="descriptionValue">Description:</label>
          <input className={`${styles.value}`} name="descriptionValue" id="descriptionValue" />
        </div>

        {isCreatingTask && <Loading />}

        <button disabled={!isValid || isCreatingTask} className={`${styles.button}`} type="submit">Create task</button>
      </Form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </>
  );
}
