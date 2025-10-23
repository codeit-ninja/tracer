<script lang="ts" module>
	export const createForm = <Input extends RemoteFormInput | void, Output>(
		remote: RemoteForm<Input, Output>
	): RemoteForm<Input, Output> => {
		return setContext('form', remote);
	};

	export const useForm = () => {
		return getContext<ReturnType<typeof createForm>>('form');
	};
</script>

<script lang="ts" generics="Input extends RemoteFormInput | void, Output">
	import type { RemoteForm, RemoteFormInput } from '@sveltejs/kit';
	import type { HTMLFormAttributes } from 'svelte/elements';
	import { getContext, setContext, type Snippet } from 'svelte';

	type Props = {
		form: RemoteForm<Input, Output>;
		children: Snippet;
	} & HTMLFormAttributes;

	let { form, children, ...restProps }: Props = $props();
	createForm(form);
</script>

<form {...form} {...restProps}>
	{@render children()}
</form>
