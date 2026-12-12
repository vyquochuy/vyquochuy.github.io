import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@/config/site';

export async function GET(context: APIContext) {
  const published = (
    await getCollection('writing', ({ data }) => !data.draft && !data.sample)
  ).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: `${SITE.name} — Writing`,
    description: SITE.defaultDescription,
    site: context.site ?? SITE.defaultSiteUrl,
    items: published.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.date,
      link: `/writing/${article.id}/`,
      categories: [article.data.category, ...article.data.tags],
      author: article.data.author ?? SITE.name,
    })),
    customData: '<language>en-us</language>',
  });
}
