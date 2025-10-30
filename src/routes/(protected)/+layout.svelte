<script lang="ts">
	import { Logo } from '$lib/components/ui/logo';

	let { children } = $props();
</script>

<div class="flex h-dvh w-dvw flex-col">
	<header class="flex items-center gap-2 border-b border-surface">
		<Logo class="w-2xs border-r border-surface px-4 py-2" />
	</header>
	<div class="flex flex-1 overflow-hidden">
		<aside class="w-2xs border-r border-surface">
			<nav class="flex flex-col">
				<a href="/" class="bg-gray-700/20 p-4">Dashboard</a>
				<a href="/projects" class="p-4">Projects</a>
			</nav>
		</aside>
		<main class="flex-1 overflow-auto">
			{@render children()}
		</main>
	</div>
</div>
