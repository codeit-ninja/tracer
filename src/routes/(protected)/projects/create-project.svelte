<script lang="ts">
	import { goto } from '$app/navigation';
	import { Alert } from '$lib/components/ui/alert';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { createProject } from '$lib/remote/projects.remote';

	const { fields, buttonProps } = createProject;

	$effect(() => {
		if (createProject.result && createProject.result.success) {
			goto(`/projects/${createProject.result.project?.id}`);
		}
	});
</script>

<Form.Root form={createProject} class="flex flex-col gap-4">
	{#if createProject.result?.success === false}
		<Alert variant="error">{createProject.result?.error?.message}</Alert>
	{/if}
	<Form.Field field={fields.name}>
		{#snippet children({ field })}
			<Input {...field.as('text')} label="Project Name" />
			<Form.FieldErrors />
		{/snippet}
	</Form.Field>
	<Form.Field field={fields.description}>
		{#snippet children({ field })}
			<Input {...field.as('text')} label="Project Description" />
			<Form.FieldErrors />
		{/snippet}
	</Form.Field>
	<Form.Button class="self-end justify-self-end" {...buttonProps}>Create Project</Form.Button>
</Form.Root>
