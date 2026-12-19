'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  Clock3,
  History,
  MapPin,
  MapPinned,
  UserRound,
  UsersRound,
} from 'lucide-react';
import { chapters, people, places, sources, type PersonKey } from '@/data/atlas';
import { eventById, events, type Milestone } from '@/data/history';
import { archive, materialsFor, relatedPicture, eventRecord } from '@/data/archive';
import { catalogByUrl, contains, normalize } from '@/lib/catalog';
import { usePortal } from './provider';
import { Arrow, CopyLink, Empty, Eyebrow, Masthead, References, Save, SearchBox } from './ui';
import { EventRows, Figure, MediaShelf, PairedNav } from './cards';

export function Timeline() {
  const { t, txt } = usePortal();
  const [term, query] = useState('');
  const [topic, filter] = useState('');
  const [index, set] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const searchYear = normalize(term);
  const matches = events.filter((e) => {
    if (topic !== '' && chapters[e.chapter].id !== topic) return false;
    if (!term.trim()) return true;
    if (/^(?:18|19|20)\d{2}$/.test(searchYear)) return e.year === Number(searchYear);
    const record = catalogByUrl.get(`/event/${e.id}`)!;
    return contains(`${record.title.join(' ')} ${record.keywords} ${record.text.join(' ')}`, term);
  });
  const active = matches[index];
  const activeImage = active && eventRecord(active);
  useEffect(() => {
    const panel = list.current;
    const node = panel?.querySelector<HTMLElement>('button[aria-current=true]');
    if (node && panel) {
      if (
        node.offsetTop < panel.scrollTop ||
        node.offsetTop + node.clientHeight > panel.scrollTop + panel.clientHeight
      )
        panel.scrollTop = node.offsetTop - panel.clientHeight / 3;
    }
  }, [index, term, topic]);
  const update = (s: string) => {
    query(s);
    set(0);
  };
  return (
    <>
      <Masthead
        title={t('الخط الزمني', 'Timeline')}
        art="time"
        description={t(
          'انتقل بين أحداث السيرة وتتبّع نتائجها والوثائق المرتبطة بها.',
          'Travel through key events, their consequences and the records they left behind.',
        )}
      />
      <div className="wrap body-section timeline-page">
        <div className="tools-line">
          <SearchBox
            value={term}
            onChange={update}
            placeholder={t('ابحث بالسنة أو الحدث أو المكان…', 'Search by year, event or place…')}
          />
          <select
            aria-label={t('تصفية بالمحطة', 'Filter by chapter')}
            className="select"
            value={topic}
            onChange={(e) => {
              filter(e.target.value);
              set(0);
            }}
          >
            <option value="">{t('جميع المحطات', 'All chapters')}</option>
            {chapters.map((c) => (
              <option value={c.id} key={c.id}>
                {txt(c.title)}
              </option>
            ))}
          </select>
          <small className="result-count" role="status">
            <History size={17} />
            {t('الأحداث: ', 'Events: ')}
            {matches.length}
          </small>
        </div>
        {active ? (
          <section className="timeline-frame">
            <div className="time-index" ref={list} aria-label={t('اختيار الحدث', 'Choose an event')}>
              {matches.map((event, i) => (
                <button
                  aria-current={index === i ? 'true' : undefined}
                  key={event.id}
                  onClick={() => {
                    set(i);
                    if (window.innerWidth <= 760) list.current?.parentElement?.scrollIntoView({ block: 'start' });
                  }}
                >
                  <span>{event.year}</span>
                  <i />
                  <strong>{txt(event.title)}</strong>
                </button>
              ))}
            </div>
            <div className="time-detail">
              <div className="time-slider">
                <button
                  disabled={index === 0}
                  onClick={() => set(index - 1)}
                  aria-label={t('الحدث السابق', 'Previous event')}
                >
                  <ArrowRight className="point-forward" size={19} />
                </button>
                <span>{matches[0].year}</span>
                <input
                  type="range"
                  aria-label={t('تصفّح الأحداث التاريخية', 'Browse historical events')}
                  value={index}
                  min={0}
                  max={matches.length - 1}
                  onChange={(e) => set(Number(e.target.value))}
                  disabled={matches.length === 1}
                  aria-valuetext={`${active.year} ${txt(active.title)}`}
                />
                <span>{matches[matches.length - 1].year}</span>
                <button
                  disabled={index === matches.length - 1}
                  aria-label={t('الحدث التالي', 'Next event')}
                  onClick={() => set(index + 1)}
                >
                  <ArrowLeft className="point-forward" size={19} />
                </button>
              </div>
              <div aria-live="polite" aria-atomic="true">
                <div className="time-cover">
                  <Image unoptimized fill src={relatedPicture(active)} alt="" />
                  <span>
                    {active.year}
                    {t('م', '')}
                  </span>
                  <small>
                    {activeImage ? (
                      <Link href={'/library/' + activeImage.id}>
                        {t('صورة من المكتبة', 'Library image')} · {txt(activeImage.date)}
                      </Link>
                    ) : (
                      t('رسم توضيحي مولّد', 'AI illustration')
                    )}
                  </small>
                </div>
                <div className="time-reading">
                  <div className="meta">
                    <Link href={'/journey/' + chapters[active.chapter].id}>
                      {txt(chapters[active.chapter].title)}
                    </Link>
                    <i />
                    <Link href={'/map/' + active.place}>
                      <MapPin size={16} />
                      {txt(places[active.place].name)}
                    </Link>
                  </div>
                  <h2>{txt(active.title)}</h2>
                  <p>{txt(active.text)}</p>
                  <div className="inline-actions">
                    <Link className="btn btn-green" href={'/event/' + active.id}>
                      {t('تفاصيل الحدث ومصادره', 'Event and sources')}
                      <Arrow size={18} />
                    </Link>
                    <Save href={'/event/' + active.id} compact />
                    <span className="fraction" dir="ltr">
                      {index + 1} / {matches.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <Empty>
            <button
              className="btn btn-green"
              onClick={() => {
                update('');
                filter('');
              }}
            >
              {t('عرض جميع الأحداث', 'Show all events')}
            </button>
          </Empty>
        )}
      </div>
    </>
  );
}

export function JourneyPage({ chapterIndex }: { chapterIndex: number }) {
  const { t, txt } = usePortal();
  const current = chapters[chapterIndex];
  const next = chapters[chapterIndex + 1];
  const stops = events.filter((e) => e.chapter === chapterIndex);
  const featured = eventById[current.focus]!;
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = rail.current?.querySelector('[aria-current=page]');
    if (node && rail.current && rail.current.scrollWidth > rail.current.clientWidth) {
      rail.current.scrollBy(node.getBoundingClientRect().x - innerWidth / 2 + 65, 0);
    }
  }, [chapterIndex]);
  return (
    <>
      <Masthead
        title={t('رحلة الملك المؤسس', 'The King’s journey')}
        art="passage"
        description={t(
          'ست محطات في سيرة الملك عبدالعزيز، من النشأة إلى الإرث الذي تركه للأجيال.',
          'Six chapters in the life and legacy of King Abdulaziz.',
        )}
      />
      <div className="wrap body-section journey-page">
        <div ref={rail} className="chapter-rail">
          {chapters.map((c, i) => (
            <Link href={`/journey/${c.id}`} key={c.id} aria-current={chapterIndex === i ? 'page' : undefined}>
              <span>0{i + 1}</span>
              {txt(c.title)}
            </Link>
          ))}
        </div>
        <section className="journey-focus">
          <div>
            <Eyebrow>
              <span dir="ltr">{current.years}</span>
            </Eyebrow>
            <h2>{txt(current.title)}</h2>
            <p>{txt(current.intro)}</p>
            <div className="inline-actions">
              <Link className="btn btn-green" href={next ? `/journey/${next.id}` : '/stories'}>
                {next ? t('المحطة التالية', 'Next chapter') : t('اكتشف المسارات', 'Explore story trails')}
                <Arrow />
              </Link>
              <Save href={'/journey/' + current.id} />
            </div>
          </div>
          <Figure event={featured} />
        </section>
        <section>
          <div className="row-heading">
            <h2>{t('أحداث المحطة', 'Events in this chapter')}</h2>
            <Link href="/timeline" className="text-link">
              {t('الخط الزمني الكامل', 'Full timeline')}
              <Arrow size={18} />
            </Link>
          </div>
          <EventRows items={stops} />
        </section>
        <MediaShelf
          items={archive.filter((a) => a.events.some((id) => stops.some((e) => e.id === id))).slice(0, 4)}
        />
      </div>
    </>
  );
}

export function EventPage({ id }: { id: string }) {
  const { t, txt } = usePortal();
  const e = eventById[id]!;
  const index = events.indexOf(e);
  const topic = chapters[e.chapter];
  const previous = events[index - 1],
    next = events[index + 1];
  const nav = (item?: Milestone): [string, string] | undefined =>
    item ? [`/event/${item.id}`, `${item.year} · ${txt(item.title)}`] : undefined;
  const materials = materialsFor(id);
  return (
    <>
      <Masthead
        title={txt(e.title)}
        parent={['/timeline', t('الخط الزمني', 'Timeline')]}
        art={e.art}
        action={
          <>
            <Save href={'/event/' + id} />
            <CopyLink />
          </>
        }
      />
      <div className="wrap body-section">
        <article className="event-story">
          <div className="reading">
            <div className="event-stamp">
              <span>
                <CalendarDays size={20} />
                {e.year}
                {t('م', '')}
              </span>
              <Link href={'/map/' + e.place}>
                <MapPin size={18} />
                {txt(places[e.place].name)}
              </Link>
              <Link href={'/journey/' + topic.id}>
                <Clock3 size={18} />
                {txt(topic.title)}
              </Link>
            </div>
            <h2>{t('السياق التاريخي', 'Historical context')}</h2>
            <p>{txt(e.text)}</p>
            <h2>{t('النتيجة والأثر', 'What followed')}</h2>
            <p>{txt(e.effect)}</p>
            {e.people.length > 0 && (
              <div className="people-block">
                <h3>
                  <UsersRound size={20} />
                  {t('شخصيات مرتبطة', 'People involved')}
                </h3>
                <div className="filter-row">
                  {e.people.map((k) => (
                    <Link className="filter-pill" href={'/person/' + k} key={k}>
                      {txt(people[k])}
                      <ChevronLeft className="point-forward" size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <References items={e.sources.map((k) => sources[k])} />
          </div>
          <div className="event-side">
            <Figure event={e} />
            <Link href={'/map/' + e.place} className="jump-row">
              <MapPinned />
              <span>
                <small>{t('اعرض على الخريطة', 'View on map')}</small>
                <strong>{txt(places[e.place].name)}</strong>
              </span>
              <Arrow />
            </Link>
            <Link href={'/journey/' + topic.id} className="jump-row">
              <History />
              <span>
                <small>{t('ضمن رحلة الملك', 'In the King’s journey')}</small>
                <strong>{txt(topic.title)}</strong>
              </span>
              <Arrow />
            </Link>
          </div>
        </article>
        {materials.length > 0 && <MediaShelf items={materials} />}
        <PairedNav prev={nav(previous)} next={nav(next)} />
      </div>
    </>
  );
}

export function PersonPage({ id }: { id: PersonKey }) {
  const { txt, t } = usePortal();
  const records = events.filter((e) => e.people.includes(id));
  const materials = archive.filter((a) => a.events.some((i) => records.some((e) => i === e.id)));
  return (
    <>
      <Masthead
        title={txt(people[id])}
        art="palace"
        parent={['/journey', t('سيرة الملك', 'Biography')]}
        action={<Save href={'/person/' + id} />}
      />
      <div className="wrap body-section">
        <div className="row-heading">
          <h2>{t('أحداث مرتبطة', 'Related events')}</h2>
          <span className="result-count">
            <UserRound size={18} />
            {records.length} {t('حدثاً', 'events')}
          </span>
        </div>
        <EventRows items={records} />
        <MediaShelf items={materials.slice(0, 4)} />
      </div>
    </>
  );
}
