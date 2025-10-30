<script lang="ts">
	let { children } = $props();
</script>

<div class="grid h-dvh w-dvw">
	{@render children?.()}
</div>
