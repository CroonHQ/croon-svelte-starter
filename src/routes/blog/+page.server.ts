import { getArticles } from '#lib/server/croon.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ articles: await getArticles() });
