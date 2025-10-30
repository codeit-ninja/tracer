<script lang="ts">
	import { cn } from '$lib/utils';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLDivElement>;

	let { children, ...restProps }: Props = $props();
</script>

<div {...restProps} class={cn('container mx-auto px-4 sm:px-6 lg:px-8', restProps.class)}>
	{@render children?.()}
</div>
