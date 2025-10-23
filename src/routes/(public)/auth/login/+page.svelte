<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { loginSchema } from '$lib/schema/auth.schema';
	import { login } from './data.remote';

	const { result } = login;
	const { username, password } = login.fields;

	$inspect(login.result);
</script>

<div class="place-self-center self-center">
	<header class="mb-4">
		<h3 class="mb-2 text-center text-3xl font-bold">Sign in</h3>
		<p class="text-center text-gray-400">Enter your email and password to sign in</p>
	</header>
	<Form.Root form={login} class="flex w-md flex-col gap-4 rounded-lg border-2 border-gray-700 bg-gray-800 p-6">
		{#if login.result?.error}
			<div class="mb-2 rounded-md bg-error-600/10 p-4 text-sm text-error">
				{login.result.error.message}
			</div>
		{/if}
		<Form.Field field={username}>
			{#snippet children({ field })}
				<Input {...field.as('text')} label="Email" />
				<Form.FieldErrors />
			{/snippet}
		</Form.Field>
		<Form.Field field={password}>
			{#snippet children({ field })}
				<Input {...field.as('password')} label="Password" />
				<Form.FieldErrors />
			{/snippet}
		</Form.Field>
		<Form.Button full class="mt-2">Sign in</Form.Button>
	</Form.Root>
</div>
