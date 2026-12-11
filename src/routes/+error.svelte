<script lang="ts">
	/** The error page in development and while navigating; a static host shows its own 404. */
	import { page } from '$app/state';

	let missing = $derived(page.status === 404);
	let heading = $derived(missing ? 'Page not found' : 'This page could not load');
</script>

<svelte:head>
	<title>{heading} · Croon starter</title>
</svelte:head>

<section class="hero">
	<h1>{heading}</h1>
	<p class="lead">
		{#if missing}
			This page does not exist, or its article is not published.
			<a href="/blog">See every article</a>.
		{:else}
			The content is not available right now.
		{/if}
	</p>
</section>
