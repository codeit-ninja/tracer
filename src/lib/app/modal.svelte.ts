import type { Component, ComponentType, SvelteComponent } from 'svelte';

export class Modal {
	isOpen = $state(false);

	title = $state<string>('Create project');

	description = $state<string | undefined>();

	content = $state<null | Component>(null);
}

export const modal = new Modal();
