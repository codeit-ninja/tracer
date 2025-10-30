<script lang="ts" generics="Value extends RemoteFormFieldValue">
	import type { RemoteFormField, RemoteFormFieldType, RemoteFormFieldValue } from '@sveltejs/kit';
	import { type Snippet } from 'svelte';
	import { createField, FieldErrors } from '.';
	import { useForm } from './form.svelte';

	type Props = {
		children: Snippet<[{ field: RemoteFormField<Value> }]>;
		field: RemoteFormField<Value>;
	};

	let { children, field = $bindable() }: Props = $props();
	createField(field);
</script>

<label>
	{@render children({ field })}
</label>
