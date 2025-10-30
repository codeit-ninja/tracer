<script lang="ts">
	import { cn } from '$lib/utils';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	type Props = {} & HTMLAnchorAttributes;

	let { ...rest }: Props = $props();
</script>

<a href="/" {...rest} class={cn('fix-font flex items-center font-bitcount text-5xl', rest.class)}>TRACER</a>
