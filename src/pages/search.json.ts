import { sitePath } from '../lib/paths';
import { dateLabel, href, plain, profile, published, sections, type Entry } from '../lib/content';
import { toolIds, tools } from '../lib/lab';
import { frontmatter, rawContent } from '../now.md';

function item(entry: Entry) {
  const { title, date, lang, tags } = entry.data;
  const summary = 'summary' in entry.data && entry.data.summary;
  return {
    group: sections[entry.collection], url: href(entry), lang,
    title: title || 'Note · ' + dateLabel(date, true), tags,
    body: [summary, plain(entry.body)].filter(Boolean).join(' '),
  };
}

export async function GET() {
  const collections = await Promise.all([published('posts'), published('projects'), published('notes')]);
  const pages = [
    ['Archive', '/archive/', 'Explore by date, topic or type. Find saved bookmarks in this browser.'],
    ['Home', '/', profile.name + ' · ' + profile.description],
    ['About me', '/about/', profile.name + ' · Coding, small tools, walks and contact information. ' + profile.email],
    ['Now', '/now/', frontmatter.summary + ' ' + plain(rawContent())],
    ['Subscribe via RSS', '/subscribe/', 'Get new posts and notes in your feed reader.'],
    ['Writing', '/posts/', 'Browse the archive by year.'],
    ['Projects', '/projects/', 'Browse project stories and demos.'],
    ['Notes', '/notes/', 'Short thoughts and observations.'],
  ];
  return Response.json([
    ...collections.flat().map(item),
    ...toolIds.map(id => {
      const { title, path, action } = tools[id];
      return { group: 'Lab', title, url: sitePath(path), body: action };
    }),
    ...pages.map(([title, url, body]) => ({ group: 'Pages', title, url: sitePath(url), body })),
  ]);
}
