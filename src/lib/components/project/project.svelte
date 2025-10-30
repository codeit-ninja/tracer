<script lang="ts">
	import type { Project } from '@prisma/client';
	import { H } from '../ui/h';

	type Props = {
		project: Project;
	};

	let { project }: Props = $props();
</script>

<a href="/projects/{project.id}" class="block rounded bg-gray-800 p-4 transition-all hover:opacity-80">
	<H level="4">{project.name}</H>
</a>
