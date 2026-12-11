<script lang="ts">
	import CroonImage from '#lib/components/CroonImage.svelte';
	import { formatDate } from '#lib/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let article = $derived(data.article);
	// The `<head>` exactly as Croon computes it from the SEO field: the title
	// with the site's suffix, every `<meta>` tag, and a canonical set by hand.
	let seo = $derived(article.seo.meta);
</script>

<svelte:head>
	<title>{seo.title ?? `${article.title} · Croon starter`}</title>
	{#each seo.tags as tag, index (index)}
		<meta {...tag} />
	{/each}
	{#each seo.links as link, index (index)}
		<link {...link} />
	{/each}
</svelte:head>

<article class="article">
	<header>
		{#if article.date}
			<p class="meta"><time datetime={article.date}>{formatDate(article.date)}</time></p>
		{/if}
		<h1>{article.title}</h1>
		{#if article.excerpt}<p class="lead">{article.excerpt}</p>{/if}
	</header>
	{#if article.cover}
		<CroonImage
			class="article__cover"
			asset={article.cover}
			sizes="(min-width: 800px) 760px, 100vw"
			priority
		/>
	{/if}
	<!-- Croon cleans HTML fields when they are saved, keeping only the toolbar's elements.
	     A Markdown field is not cleaned: render and sanitize it on the site instead. -->
	<div class="prose">{@html article.body ?? ''}</div>
	{#if article.author}
		<aside class="author">
			{#if article.author.photo}
				<CroonImage class="author__photo" asset={article.author.photo} sizes="64px" />
			{/if}
			<div>
				<p class="author__name">{article.author.name}</p>
				{#if article.author.bio}<p class="author__bio">{article.author.bio}</p>{/if}
			</div>
		</aside>
	{/if}
</article>
