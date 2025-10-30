<script lang="ts">
	import { H } from '$lib/components/ui/h/index.js';

	const { data } = $props();

	$inspect(data);
</script>

<header class="border-b border-surface p-8">
	<H>{data.project.name}</H>
</header>
