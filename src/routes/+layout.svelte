<script lang="ts">
	import { Modal } from '$lib/components/ui/modal';
	import favicon from '$lib/assets/favicon.svg';

	import '@fontsource-variable/bitcount-grid-single';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Modal />

{@render children?.()}
