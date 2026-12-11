import { CROON_CONTENT_TOKEN, CROON_URL } from '$app/env/private';
import type { Article } from '#lib/article.ts';
import type { HomeRecord, RecordList, SingletonResponse } from '#lib/croon.types.ts';

/**
 * Reads Croon's Content API while the site builds. It is a server module, so
 * the token it holds never ships to browsers.
 */
async function croonFetch<T>(path: string): Promise<T> {
	const response = await fetch(`${CROON_URL}/api/content/${path}`, {
		headers: { Authorization: `Bearer ${CROON_CONTENT_TOKEN}` }
	});

	if (!response.ok) throw new Error(`Croon answered ${response.status} for ${path}`);

	return (await response.json()) as T;
}

/** The home page's singleton, or null while it has no published record. */
export async function getHome(): Promise<HomeRecord | null> {
	const { data } = await croonFetch<SingletonResponse<HomeRecord>>('home');

	return data;
}

/** The newest articles with their authors; every one when `limit` is left out. */
export async function getArticles(limit?: number): Promise<Article[]> {
	const articles: Article[] = [];
	// The Content API answers at most 100 records at a time.
	const pageSize = Math.min(limit ?? 100, 100);
	let total = 1;

	for (let offset = 0; offset < total && (!limit || articles.length < limit); offset += pageSize) {
		const page = await croonFetch<RecordList<Article>>(
			`article?sort=-date&include=author&limit=${pageSize}&offset=${offset}`
		);

		articles.push(...page.data.filter((article) => article.slug));
		total = page.meta.total;
	}

	return limit ? articles.slice(0, limit) : articles;
}

/** One article by its slug, or null when none is published with it. */
export async function getArticle(slug: string): Promise<Article | null> {
	const page = await croonFetch<RecordList<Article>>(
		`article?filter[slug]=${encodeURIComponent(slug)}&include=author&limit=1`
	);

	return page.data[0] ?? null;
}
