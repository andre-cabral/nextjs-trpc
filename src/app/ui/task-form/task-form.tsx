'use client'
import { useState, useEffect } from 'react';
import { useFormStatus } from "react-dom";
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import Form from 'next/form';
import Link from 'next/link';
import { schema } from '../../../types/task-zod-schema';
import Loading from '../general/loading';
import styles from './task-form.module.scss';

function SubmitButton({isValid, buttonText}) {
  // hook to check if the parent form is with a pending status
  // needs to be on a child element of the form
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={!isValid || pending}>
      {buttonText}
    </button>
  );
}

export default function TaskForm({
  submitAction,
  title,
  buttonText,
  defaultId = '',
  defaultTitle = '',
  defaultDescription = '',
}) {
  // using the state to make sure the page has completely loaded, so we don't
  // have problems with the form not submitting or not validating correctly
  const [isLoaded, setIsLoaded] = useState(false);

  // using the state to show errors
  const [error, setError] = useState(null);
  
  // state that sets on the onchange event of the form checking its validation
  const [isValid, setIsValid] = useState(false);

  // submits the form. sets the isSubmitting state to true on start
  // and to false if an error happens
  const handleSubmit = async (formData) => {
    try {
      const result = await submitAction(formData);
      
      // if an error happens inside the submitAction it doesnt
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
  };

  // function to check if the form is valid to make the button active
  const checkIsFormValid = (formElement) => {
    const formData = new FormData(formElement);
    
    const dataToValidate = Object.fromEntries(formData.entries());
    const validation = schema.safeParse(dataToValidate);

    setIsValid(validation.success);
  }

  // effect that is executed when the page has finished loading
  // and set the state that controls it
  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return <Loading />;

  return (
    <>
      <Link className={`${styles.link}`} href="/">Return to the tasks list</Link>
      <Form className={`${styles.form}`} action={handleSubmit} onChange={(e) => checkIsFormValid(e.currentTarget)}>
        
        <h1 className={`${styles.title}`}>{title}</h1>

        <input defaultValue={defaultId} type="hidden" name="idValue" id="idValue" />

        <div className={`${styles.container}`}>
          <label htmlFor="titleValue">Title:</label>
          <input defaultValue={defaultTitle} className={`${styles.value}`} name="titleValue" id="titleValue" />
        </div>

        <div className={`${styles.container}`}>
          <label htmlFor="descriptionValue">Description:</label>
          <input defaultValue={defaultDescription} className={`${styles.value}`} name="descriptionValue" id="descriptionValue" />
        </div>

        <SubmitButton buttonText={buttonText} isValid={isValid} />
      </Form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </>
  );
}
