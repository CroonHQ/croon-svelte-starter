<script lang="ts">
	import '../app.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<header class="header">
	<a class="header__brand" href="/">Croon starter</a>
	<nav>
		<a href="/blog">Blog</a>
	</nav>
</header>
<main class="main">
	{@render children()}
</main>
<footer class="footer">
	Content from <a href="https://croon.dev">Croon</a>, a headless CMS for PHP hosting.
</footer>
