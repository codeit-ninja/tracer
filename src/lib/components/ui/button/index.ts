import type { Snippet } from 'svelte';
import type { Button as BitsButton } from 'bits-ui';
import Button from './button.svelte';

export type ButtonProps = BitsButton.RootProps & {
	variant?: 'primary' | 'secondary' | 'ghost' | 'link' | 'outline' | 'white' | 'muted';
	full?: boolean;
	loading?: boolean;
	children: Snippet;
};

export { Button };
