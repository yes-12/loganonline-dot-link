import { getCollection } from 'astro:content';

export const prerender = true;

const siteUrl = 'https://loganonline.link';

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export async function GET() {
	const posts = await getCollection('posts');
	const paths = ['/', '/blog', ...posts.map((post) => `/blog/${encodeURIComponent(post.id)}`)];
	const entries = paths
		.map((path) => `\t<url>\n\t\t<loc>${escapeXml(new URL(path, siteUrl).href)}</loc>\n\t</url>`)
		.join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;

	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
}
