<script lang="ts">
	import { Dialog } from 'bits-ui';
	import { modal } from '$lib/app';
	import { cn } from '$lib/utils';
	import X from 'phosphor-svelte/lib/X';
</script>

<Dialog.Root open={modal.isOpen}>
	<Dialog.Portal>
		<Dialog.Overlay
			class={cn(
				'fixed inset-0 z-50 bg-gray-700/10 backdrop-blur-sm',
				'data-[state=closed]:fade-out data-[state=open]:fade-in'
			)}
		/>
		<Dialog.Content
			class={cn(
				'fixed top-0 right-0 z-50 h-dvh w-md bg-gray-900',
				'data-[state=closed]:animate-out data-[state=open]:animate-in',
				'data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right'
			)}
		>
			<header class="border-b border-surface">
				<Dialog.Title class="flex items-center justify-between p-6 text-lg font-medium">
					{modal.title}
					<Dialog.Close class="cursor-pointer">
						<X size="24" />
					</Dialog.Close>
				</Dialog.Title>
				{#if modal.description}
					<Dialog.Description class="px-6 pb-4 text-sm text-muted">
						{modal.description}
					</Dialog.Description>
				{/if}
			</header>
			<div class="p-6">
				<svelte:component this={modal.content} />
			</div>
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
