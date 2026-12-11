import type { ArticleRecord, WithIncluded } from '#lib/croon.types.ts';

/** An article as the pages read it: with its author as a record. */
export type Article = WithIncluded<ArticleRecord, 'author'>;
