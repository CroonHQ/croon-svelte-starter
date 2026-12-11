import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// The site is static: `vite build` reads Croon and writes every page to
			// `build/`. Without options, so Vercel serves it with its own settings.
			adapter: adapter(),
			// A model without records has no detail pages to find.
			prerender: { handleUnseenRoutes: 'ignore' }
		})
	]
});
