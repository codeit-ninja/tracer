<script lang="ts">
	import type { RemoteFormIssue } from '@sveltejs/kit';
	import type { Snippet } from 'svelte';
	import { useField } from '.';

	type Props = {
		children?: Snippet<[{ issues: RemoteFormIssue[] | undefined }]>;
	};

	let { children }: Props = $props();
	let field = useField();
	let issues = $derived(field.issues());
</script>

{#if typeof children === 'function'}
	{@render children({ issues })}
{:else if issues}
	<ul class="mt-1 text-sm text-red-600">
		{#each issues as issue}
			<li>{issue.message}</li>
		{/each}
	</ul>
{/if}
