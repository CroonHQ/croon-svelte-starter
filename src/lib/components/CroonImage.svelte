<script lang="ts">
	/** An image of Croon's media library, in the sizes and formats Croon makes of it. */
	import type { Asset } from '#lib/croon.types.ts';

	interface Props {
		asset: Asset;
		/** How wide the image shows, for the browser to pick a size. */
		sizes: string;
		class?: string;
		priority?: boolean;
	}

	let { asset, sizes, class: className, priority = false }: Props = $props();
</script>

<picture>
	{#each Object.entries(asset.srcset ?? {}) as [type, srcset] (type)}
		<source {type} {srcset} {sizes} />
	{/each}
	<img
		class={className}
		src={asset.url}
		alt={asset.alt ?? ''}
		width={asset.width ?? undefined}
		height={asset.height ?? undefined}
		loading={priority ? 'eager' : 'lazy'}
		fetchpriority={priority ? 'high' : undefined}
		decoding="async"
	/>
</picture>
