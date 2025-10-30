<script lang="ts">
	import { modal } from '$lib/app';
	import { Project } from '$lib/components/project';
	import { Button } from '$lib/components/ui/button';
	import { H } from '$lib/components/ui/h';
	import { getProjects } from '$lib/remote/projects.remote';
	import CreateProject from './create-project.svelte';

	const query = getProjects({});

	modal.content = CreateProject;
</script>

<div>
	<header class="mb-6 border-b border-surface p-8">
		<H level="1">Projects</H>
	</header>
	<div class="px-8 pb-8">
		{#if query.current && query.current.length < 1}
			<div class="place-self-center text-center">
				<p class="mb-4 text-center text-lg text-muted">You have no projects yet, create your first one.</p>
				<Button variant="muted">Create Project</Button>
			</div>
		{:else if query.current}
			<div class="grid grid-cols-4">
				{#each query.current as project}
					<Project {project} />
				{/each}
			</div>
		{/if}
	</div>
</div>
