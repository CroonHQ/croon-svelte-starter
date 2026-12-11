import { getArticles, getHome } from '#lib/server/croon.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [home, articles] = await Promise.all([getHome(), getArticles(3)]);

	return { home, articles };
};
