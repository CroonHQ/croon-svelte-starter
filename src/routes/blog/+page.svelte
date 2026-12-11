<script lang="ts">
	import ArticleCard from '#lib/components/ArticleCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Blog · Croon starter</title>
	<meta name="description" content="A SvelteKit site whose content comes from Croon." />
</svelte:head>

<h1>Blog</h1>
{#if data.articles.length > 0}
	<div class="grid">
		{#each data.articles as article (article.id)}
			<ArticleCard {article} />
		{/each}
	</div>
{:else}
	<p class="lead">No articles are published yet.</p>
{/if}
