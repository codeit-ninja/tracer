<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		variant?: 'info' | 'warning' | 'error' | 'success';
		children: Snippet;
	};

	let { variant = 'info', children }: Props = $props();
</script>

<div
	class={cn(
		'rounded px-5 py-3 text-sm font-medium',
		variant === 'info' && 'bg-secondary/10 text-secondary',
		variant === 'warning' && 'bg-warning/10 text-warning',
		variant === 'error' && 'bg-error/10 text-error',
		variant === 'success' && 'bg-success/10 text-success-400'
	)}
>
	{@render children()}
</div>
