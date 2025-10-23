import type { RemoteFormField } from '@sveltejs/kit';
import { getContext, setContext } from 'svelte';
import Form from './form.svelte';
import Field from './form-field.svelte';
import FieldErrors from './form-field-errors.svelte';
import Button from './form-button.svelte';

export const createField = (field: RemoteFormField<any>) => setContext('form-field', field);
export const useField = () => getContext<ReturnType<typeof createField>>('form-field');

export { Form as Root, Field, FieldErrors, Button };
