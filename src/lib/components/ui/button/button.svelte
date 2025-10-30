<script lang="ts">
	import type { ButtonProps } from '.';
	import { cn } from '$lib/utils';
	import { Button } from 'bits-ui';
	import SpinnerGapIcon from 'phosphor-svelte/lib/SpinnerGap';

	let {
		variant = 'primary',
		full = false,
		loading = $bindable(false),
		children,
		...restProps
	}: ButtonProps = $props();
</script>

<Button.Root
	{...restProps}
	class={cn(
		'cursor-pointer gap-2 rounded px-4 py-2 font-medium',
		'inline-flex items-center justify-center',
		'transition-all hover:opacity-80 active:scale-[0.98]',
		'disabled:cursor-not-allowed disabled:opacity-50',
		variant === 'primary' && 'bg-primary text-white',
		variant === 'secondary' && 'bg-secondary text-white',
		variant === 'ghost' && 'bg-transparent p-0 hover:-translate-x-2',
		variant === 'link' && 'bg-transparent p-0 text-primary underline hover:no-underline',
		variant === 'outline' && 'border border-gray-200 bg-transparent hover:bg-gray-50 hover:text-gray-600',
		variant === 'white' && 'bg-white text-gray-900 hover:bg-gray-100',
		variant === 'muted' && 'bg-gray-800',
		full && 'w-full',
		loading && 'cursor-not-allowed opacity-50',
		restProps.class
	)}
	disabled={loading}
>
	{#if loading}
		<SpinnerGapIcon class="animate-spin" weight="bold" size="24" />
	{/if}
	{@render children()}
</Button.Root>
