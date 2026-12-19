import { catalog, type SearchEntry } from '@/lib/catalog';
import { retrieve, type Answer } from '@/lib/retrieval';

/** Turn retrieved catalogue records into the grounded answer shown by the knowledge guide. */
export function composeAnswer(match: SearchEntry[], index: 0 | 1): Answer {
  if (!match.length) return { mode: 'empty', text: '', related: [] };
  const overview =
    (match[0].href === '/event/national-day' && ['/event/birth', '/event/education'].includes(match[1]?.href)) ||
    (match[0].href === '/event/road' && match[1]?.href === '/event/sands');
  const supporting = match.slice(0, overview ? 3 : 1);
  const text = overview
    ? supporting.map((entry) => entry.text[index].split('.')[0] + '.').join(' ')
    : match[0].text[index];
  return { text, mode: 'extract', related: supporting.map((entry) => entry.href) };
}

/** Fully local, source-linked answer used by the static edition (and as a server fallback). */
export function answerFromCatalog(question: string, index: 0 | 1): Answer {
  return composeAnswer(retrieve(question, catalog), index);
}
