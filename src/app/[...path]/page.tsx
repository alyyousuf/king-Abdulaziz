import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  b,
  chapters,
  people,
  personKeys,
  places,
  placeKeys,
  type Bilingual,
  type PersonKey,
  type PlaceKey,
} from '@/data/atlas';
import { events } from '@/data/history';
import { archive } from '@/data/archive';
import { trails, units } from '@/data/learning';
import { EventPage, JourneyPage, PersonPage, Timeline } from '@/components/history';
import { Library, RecordPage } from '@/components/library';
import { Story, Stories } from '@/components/stories';
import { Lab, Lesson } from '@/components/lab';
import { About, Saved, SourceGuide } from '@/components/about';
import MapPage from '@/components/map';

type Props = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

/** Every catalogue route is emitted as a static page for GitHub Pages. */
export function generateStaticParams(): { path: string[] }[] {
  const paths: string[][] = [
    ...['journey', 'timeline', 'library', 'map', 'stories', 'lab', 'about', 'saved', 'sources'].map((section) => [
      section,
    ]),
    ...chapters.map((chapter) => ['journey', chapter.id]),
    ...personKeys.map((key) => ['person', key]),
    ...placeKeys.map((key) => ['map', key]),
    ...events.map((event) => ['event', event.id]),
    ...archive.map((record) => ['library', record.id]),
    ...trails.map((trail) => ['stories', trail.id]),
    ...units.map((unit) => ['lab', unit.id]),
    ...trails.map((trail) => ['map', 'route', trail.id]),
  ];
  return paths.map((path) => ({ path }));
}
function resolve(path: string[]): { title: Bilingual; view: React.ReactNode } | null {
  const [section, id, stop] = path;
  if (path.length > 2) {
    if (path.length === 3 && section === 'map' && id === 'route') {
      const trail = trails.find((t) => t.id === stop);
      if (trail) return { title: trail.title, view: <MapPage key={stop} trailId={stop} /> };
    }
    return null;
  }
  if (!id) {
    switch (section) {
      case 'journey':
        return { title: b('رحلة الملك المؤسس', 'The King’s journey'), view: <JourneyPage chapterIndex={0} /> };
      case 'timeline':
        return { title: b('الخط الزمني', 'Timeline'), view: <Timeline /> };
      case 'library':
        return { title: b('المكتبة الرقمية', 'Digital library'), view: <Library /> };
      case 'map':
        return { title: b('الخريطة التاريخية', 'Historical map'), view: <MapPage /> };
      case 'stories':
        return { title: b('المسارات القصصية', 'Story trails'), view: <Stories /> };
      case 'lab':
        return { title: b('المختبر التعليمي', 'Learning lab'), view: <Lab /> };
      case 'about':
        return { title: b('عن البوابة', 'About the portal'), view: <About /> };
      case 'saved':
        return { title: b('المحفوظات', 'Saved items'), view: <Saved /> };
      case 'sources':
        return { title: b('المصادر والحقوق', 'Sources and rights'), view: <SourceGuide /> };
      default:
        return null;
    }
  }
  if (section === 'journey') {
    const index = chapters.findIndex((s) => s.id === id);
    if (index !== -1) return { title: chapters[index].title, view: <JourneyPage chapterIndex={index} /> };
  }
  if (section === 'person' && personKeys.includes(id as PersonKey))
    return { title: people[id as PersonKey], view: <PersonPage id={id as PersonKey} /> };
  if (section === 'map' && placeKeys.includes(id as PlaceKey))
    return { title: places[id as PlaceKey].name, view: <MapPage key={id} place={id as PlaceKey} /> };
  if (section === 'event') {
    const item = events.find((e) => e.id === id);
    if (item) return { title: item.title, view: <EventPage id={id} /> };
  }
  if (section === 'library') {
    const item = archive.find((e) => e.id === id);
    if (item) return { title: item.title, view: <RecordPage key={id} id={id} /> };
  }
  if (section === 'stories') {
    const item = trails.find((e) => e.id === id);
    if (item) return { title: item.title, view: <Story key={id} id={id} /> };
  }
  if (section === 'lab') {
    const item = units.find((e) => e.id === id);
    if (item) return { title: item.title, view: <Lesson key={id} id={id} /> };
  }
  return null;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const screen = resolve((await params).path);
  if (!screen) return { title: '404' };
  return { title: screen.title[0] };
}
export default async function PortalPage({ params }: Props) {
  const screen = resolve((await params).path);
  if (!screen) notFound();
  return screen.view;
}
