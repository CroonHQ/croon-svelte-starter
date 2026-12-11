<script lang="ts">
	/** An article in a list: its cover, date, author, title, and excerpt. */
	import CroonImage from '#lib/components/CroonImage.svelte';
	import { formatDate } from '#lib/format.ts';
	import type { Article } from '#lib/article.ts';

	interface Props {
		article: Article;
		/** The title's heading level, one below the list's own heading. */
		heading?: 'h2' | 'h3';
	}

	let { article, heading = 'h2' }: Props = $props();
</script>

<article class="card">
	<a class="card__link" href={`/blog/${article.slug}`}>
		{#if article.cover}
			<CroonImage
				class="card__image"
				asset={article.cover}
				sizes="(min-width: 900px) 33vw, 100vw"
			/>
		{/if}
		<p class="meta">
			{#if article.date}<time datetime={article.date}>{formatDate(article.date)}</time>{/if}
			{#if article.author?.name}<span> · {article.author.name}</span>{/if}
		</p>
		<svelte:element this={heading} class="card__title">{article.title}</svelte:element>
		{#if article.excerpt}<p class="card__excerpt">{article.excerpt}</p>{/if}
	</a>
</article>
