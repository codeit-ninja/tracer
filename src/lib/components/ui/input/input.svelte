<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '$lib/utils';
	import { useId } from 'bits-ui';

	type Props = {
		label: string;
	} & HTMLAttributes<HTMLInputElement>;

	let { label, id = useId(), ...restProps }: Props = $props();
</script>

<label class="mb-2 block text-sm font-medium text-gray-300" for={id}>{label}</label>
<input
	{...restProps}
	{id}
	class={cn(
		'w-full rounded-md border border-gray-600 px-4 py-3 outline-none',
		'focus:bg-gray-700/30 focus:ring-4 focus:ring-primary-900',
		restProps.class
	)}
/>
