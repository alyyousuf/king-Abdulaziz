import {
  b,
  chapters,
  image,
  people,
  personKeys,
  places,
  placeKeys,
  sources,
  type Bilingual,
  type Citation,
} from '@/data/atlas';
import { events, atPlace } from '@/data/history';
import { archive, formats, materialsFor, relatedPicture } from '@/data/archive';
import { trails, units } from '@/data/learning';

export const labels = {
  event: b('حدث', 'Event'),
  material: b('مادة', 'Library'),
  person: b('شخصية', 'Person'),
  place: b('مكان', 'Place'),
  chapter: b('محطة', 'Chapter'),
  story: b('مسار', 'Story'),
  lesson: b('درس', 'Lesson'),
};
export type Kind = keyof typeof labels;
export interface SearchEntry {
  href: string;
  kind: Kind;
  title: Bilingual;
  text: Bilingual;
  keywords: string;
  date?: Bilingual;
  picture?: string;
  references: Citation[];
  links: string[];
}
const eventPath = (id: string) => '/event/' + id;
const combine = (a: Bilingual, c: Bilingual) => b(`${a[0]} ${c[0]}`, `${a[1]} ${c[1]}`);
export const catalog: SearchEntry[] = [
  ...events.map((e): SearchEntry => ({
    href: eventPath(e.id),
    kind: 'event',
    title: e.title,
    text: combine(e.text, e.effect),
    picture: relatedPicture(e),
    date: b(`${e.year}م`, `${e.year}`),
    keywords: [
      e.year,
      e.keywords,
      ...places[e.place].name,
      ...e.people.filter((k) => k !== 'king').flatMap((k) => people[k]),
    ].join(' '),
    references: e.sources.map((s) => sources[s]),
    links: [
      `/journey/${chapters[e.chapter].id}`,
      `/map/${e.place}`,
      ...e.people.map((p) => `/person/${p}`),
      ...materialsFor(e.id).map((a) => `/library/${a.id}`),
    ],
  })),
  ...archive.map((a): SearchEntry => ({
    href: `/library/${a.id}`,
    kind: 'material',
    title: a.title,
    text: a.text,
    date: a.date,
    picture: a.picture,
    keywords: [...formats[a.type], ...a.date, ...a.source.title, a.transcript, a.translation].join(' '),
    references: a.reference ? [a.source, a.reference] : [a.source],
    links: a.events.map(eventPath),
  })),
  ...placeKeys.map((id): SearchEntry => ({
    href: `/map/${id}`,
    kind: 'place',
    title: places[id].name,
    text: b('الخريطة التاريخية', 'Historical map'),
    keywords: '',
    links: atPlace(id).map((e) => eventPath(e.id)),
    references: [],
  })),
  ...personKeys.map((id): SearchEntry => ({
    href: `/person/${id}`,
    kind: 'person',
    title: people[id],
    text: b('الشخصيات المرتبطة بالأحداث', 'People and events'),
    keywords: id === 'king' ? 'ابن سعود ابن سعود ibn saud founder أبو تركي معزي عبد العزيز' : '',
    links: events.filter((e) => e.people.includes(id)).map((e) => eventPath(e.id)),
    references: [],
  })),
  ...chapters.map((c, i): SearchEntry => ({
    href: `/journey/${c.id}`,
    kind: 'chapter',
    title: c.title,
    text: c.intro,
    date: b(c.years, c.years),
    picture: image(c.art),
    keywords: c.years,
    references: [],
    links: events.filter((e) => e.chapter === i).map((e) => eventPath(e.id)),
  })),
  ...trails.map((s): SearchEntry => ({
    href: `/stories/${s.id}`,
    kind: 'story',
    title: s.title,
    text: s.intro,
    picture: image(s.art),
    keywords: '',
    references: [],
    links: s.stops.map(eventPath),
  })),
  ...units.map((u): SearchEntry => ({
    href: `/lab/${u.id}`,
    kind: 'lesson',
    title: u.title,
    text: u.goal,
    keywords: 'اختبار مختبر تعليمي quiz worksheet',
    references: [],
    links: u.questions.map((q) => eventPath(q.event)),
  })),
];
export const catalogByUrl = new Map(catalog.map((item) => [item.href, item]));

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670]/g, '')
    .replace(/[٠-٩]/g, (x) => String(x.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (x) => String(x.charCodeAt(0) - 1776))
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/([0-9])(?:هـ?|م)(?=\s|$)/g, '$1')
    .replace(/عبد\s+(?=ال)/g, 'عبد')
    .replace(/abdul[\s-]+(aziz|rahman)/g, 'abdul$1')
    .replace(/[^a-z0-9\u0621-\u064a]+/g, ' ')
    .trim();
}
export function terms(query: string) {
  return normalize(query).split(' ').filter(Boolean);
}
export function contains(value: string, query: string) {
  const body = normalize(value);
  return terms(query).every((part) => body.includes(part));
}
export function search(query: string, list = catalog): SearchEntry[] {
  const words = terms(query);
  if (!words.length) return [];
  const phrase = words.join(' ');
  return list
    .map((item) => {
      const title = normalize(item.title.join(' ')),
        keys = normalize(item.keywords),
        body = normalize(item.text.join(' '));
      let score = title.includes(phrase) ? 24 : 0;
      for (const word of words) {
        if (title.includes(word)) score += 8;
        else if (keys.includes(word)) score += 4;
        else if (body.includes(word)) score++;
        else return { item, score: 0 };
      }
      return { item, score };
    })
    .filter((v) => v.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((v) => v.item);
}
