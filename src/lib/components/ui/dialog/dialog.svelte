<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import { cn } from '$lib/utils.js';

	type $$Props = DialogPrimitive.Props;

	export let open: $$Props['open'] = false;
</script>

<DialogPrimitive.Root bind:open {...$$restProps}>
	<slot />
</DialogPrimitive.Root>
