import { error } from '@sveltejs/kit';
import { getArticle, getArticles } from '#lib/server/croon.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/** One page per published article, written while the site builds. */
export const entries: EntryGenerator = async () => {
	const articles = await getArticles();

	return articles.map((article) => ({ slug: article.slug! }));
};

export const load: PageServerLoad = async ({ params }) => {
	const article = await getArticle(params.slug);

	if (!article) error(404, 'Article not found');

	return { article };
};
