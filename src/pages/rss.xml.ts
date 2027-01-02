import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { experimental_AstroContainer } from 'astro/container';
import { getCollection, render } from 'astro:content';

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const cleanRssHtml = (html: string, site: URL) =>
  html
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<div class="code-header">[\s\S]*?<\/button><\/div>/gi, '')
    .replace(/\sstyle="[^"]*"/gi, '')
    .replace(/\stabindex="0"/gi, '')
    .replace(/<input\b[^>]*type="checkbox"[^>]*>/gi, (tag) =>
      /\bchecked\b/i.test(tag) ? '☑' : '☐'
    )
    .replace(/\b(src|href)="(\/[^"]*)"/gi, (_match, attr: string, path: string) => {
      const absolute = new URL(path, site).toString();
      return `${attr}="${escapeHtml(absolute)}"`;
    })
    .trim();

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const site = import.meta.env.DEV
    ? new URL(context.url.origin)
    : (context.site ?? new URL('https://joniec.dev'));
  const rssUrl = new URL('/rss.xml', site).toString();

  const container = await experimental_AstroContainer.create();

  const items = await Promise.all(
    posts.map(async (post) => {
      const { Content } = await render(post);
      const rendered = await container.renderToString(Content);
      let content = cleanRssHtml(rendered, site);

      if (post.data.project) {
        const { name, description, url } = post.data.project;
        content += `\n<hr /><p><strong><a href="${escapeHtml(url)}">${escapeHtml(name)}</a></strong> — ${escapeHtml(description)}</p>`;
      }

      return {
        title: post.data.title,
        pubDate: post.data.pubDate,
        description: post.data.description,
        link: `/blog/${post.id}`,
        content,
      };
    })
  );

  return rss({
    title: 'Jakub Joniec',
    description: 'Articles and notes on technology, personal projects, design, and other topics.',
    site,
    trailingSlash: false,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
    },
    customData: `<language>en-us</language><atom:link href="${rssUrl}" rel="self" type="application/rss+xml" />`,
    items,
  });
}
