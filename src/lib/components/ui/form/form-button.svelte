<script lang="ts">
	import { Button, type ButtonProps } from '../button';

	let {
		variant = 'primary',
		full = false,
		loading = $bindable(false),
		children,
		...restProps
	}: ButtonProps = $props();
</script>

<Button {variant} {full} {loading} {...restProps}>{@render children()}</Button>
