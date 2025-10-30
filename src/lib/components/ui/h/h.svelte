<script lang="ts">
	import { cn } from '$lib/utils';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = {
		level?: 1 | 2 | 3 | 4 | 5 | 6 | '1' | '2' | '3' | '4' | '5' | '6';
		children: Snippet;
	} & HTMLAttributes<HTMLHeadingElement>;

	let { level = 1, children, ...rest }: Props = $props();
</script>

<svelte:element
	this={`h${level}`}
	{...rest}
	class={cn(
		'leading-tight font-semibold',
		level == 1 && 'text-4xl',
		level == 2 && 'text-3xl',
		level == 3 && 'text-2xl',
		level == 4 && 'text-xl',
		level == 5 && 'text-lg',
		level == 6 && 'text-base',
		rest.class
	)}
>
	{@render children()}
</svelte:element>
