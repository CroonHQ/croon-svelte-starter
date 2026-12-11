<script lang="ts">
	import ArticleCard from '#lib/components/ArticleCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Croon starter</title>
	<meta name="description" content="A SvelteKit site whose content comes from Croon." />
</svelte:head>

<section class="hero">
	<h1>{data.home?.title ?? 'Croon starter'}</h1>
	{#if data.home?.intro}<p class="lead">{data.home.intro}</p>{/if}
</section>
<section>
	<h2 class="section-title">Latest articles</h2>
	<div class="grid">
		{#each data.articles as article (article.id)}
			<ArticleCard {article} heading="h3" />
		{/each}
	</div>
	<p><a class="button" href="/blog">All articles</a></p>
</section>
