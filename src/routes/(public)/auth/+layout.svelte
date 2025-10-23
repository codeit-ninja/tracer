<script lang="ts">
	let { children } = $props();
</script>

<div class="grid h-dvh w-dvw bg-background text-white">
	{@render children?.()}
</div>
