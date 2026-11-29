import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const show = JSON.parse(readFileSync(new URL('data/show.json', root), 'utf8'));
const episodes = JSON.parse(readFileSync(new URL('data/episodes.json', root), 'utf8'));

const feedUrl = `${show.link.replace(/\/$/, '')}/feed.xml`;

const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const rssDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString();
};

const explicit = (value) => (value === true || value === 'true' ? 'true' : 'false');

const channel = [
  `    <title>${esc(show.title)}</title>`,
  `    <link>${esc(show.link)}</link>`,
  `    <atom:link href="${esc(feedUrl)}" rel="self" type="application/rss+xml" />`,
  `    <description>${esc(show.description)}</description>`,
  `    <language>${esc(show.language || 'fa')}</language>`,
  `    <copyright>${esc(show.copyright || '')}</copyright>`,
  `    <managingEditor>${esc(show.ownerEmail || show.email || '')} (${esc(show.author || show.ownerName || '')})</managingEditor>`,
  `    <webMaster>${esc(show.ownerEmail || show.email || '')} (${esc(show.author || show.ownerName || '')})</webMaster>`,
  `    <lastBuildDate>${rssDate(new Date())}</lastBuildDate>`,
  `    <generator>Khamcast feed generator</generator>`,
  `    <itunes:type>episodic</itunes:type>`,
  `    <itunes:author>${esc(show.author || show.ownerName || '')}</itunes:author>`,
  `    <itunes:summary>${esc(show.description)}</itunes:summary>`,
  show.subtitle ? `    <itunes:subtitle>${esc(show.subtitle)}</itunes:subtitle>` : null,
  `    <itunes:owner>`,
  `      <itunes:name>${esc(show.ownerName || show.author || '')}</itunes:name>`,
  `      <itunes:email>${esc(show.ownerEmail || show.email || '')}</itunes:email>`,
  `    </itunes:owner>`,
  show.image ? `    <itunes:image href="${esc(show.image)}" />` : null,
  `    <itunes:explicit>${explicit(show.explicit)}</itunes:explicit>`,
  show.category
    ? `    <itunes:category text="${esc(show.category)}">${show.subcategory ? `\n      <itunes:category text="${esc(show.subcategory)}" />\n    ` : ''}</itunes:category>`
    : null,
].filter(Boolean);

const items = episodes.map((episode, index) => {
  const number = episode.number ?? index + 1;
  const guid = episode.guid || `${feedUrl}#episode-${number}`;
  return [
    `    <item>`,
    `      <title>${esc(episode.title)}</title>`,
    `      <description>${esc(episode.description || '')}</description>`,
    `      <itunes:summary>${esc(episode.description || '')}</itunes:summary>`,
    `      <itunes:author>${esc(show.author || show.ownerName || '')}</itunes:author>`,
    episode.subtitle ? `      <itunes:subtitle>${esc(episode.subtitle)}</itunes:subtitle>` : null,
    `      <itunes:episode>${number}</itunes:episode>`,
    `      <itunes:episodeType>${esc(episode.type || 'full')}</itunes:episodeType>`,
    `      <itunes:duration>${esc(episode.duration || '00:00')}</itunes:duration>`,
    `      <itunes:explicit>${explicit(episode.explicit ?? show.explicit)}</itunes:explicit>`,
    episode.image ? `      <itunes:image href="${esc(episode.image)}" />` : null,
    `      <enclosure url="${esc(episode.audioUrl)}" length="${Number(episode.bytes) || 0}" type="audio/mpeg" />`,
    `      <guid isPermaLink="false">${esc(guid)}</guid>`,
    `      <pubDate>${rssDate(episode.pubDate)}</pubDate>`,
    `    </item>`,
  ].filter(Boolean).join('\n');
});

const xml = [
  `<?xml version="1.0" encoding="UTF-8"?>`,
  `<rss version="2.0" xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" xmlns:atom="http://www.w3.org/2005/Atom">`,
  `  <channel>`,
  channel.join('\n'),
  items.join('\n'),
  `  </channel>`,
  `</rss>`,
  ``,
].join('\n');

writeFileSync(new URL('feed.xml', root), xml, 'utf8');
console.log(`✓ feed.xml generated with ${episodes.length} episode(s)`);
