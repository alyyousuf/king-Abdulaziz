'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { ArrowLeft, ChevronRight, Flag, Map, MapPin, RotateCcw, Route, ScrollText } from 'lucide-react';
import { image, places, sources } from '@/data/atlas';
import { eventById } from '@/data/history';
import { materialsFor } from '@/data/archive';
import { trails } from '@/data/learning';
import { usePortal } from './provider';
import { Arrow, Eyebrow, Masthead, References, Save } from './ui';
import { Figure } from './cards';

export function Stories() {
  const { txt, t } = usePortal();
  return (
    <>
      <Masthead
        title={t('المسارات القصصية', 'Story trails')}
        art="passage"
        description={t(
          'خمس رحلات تربط بين الشخصيات والأماكن والوثائق. اختر مسارك وتوقّف عند كل حدث.',
          'Five journeys through people, places and records. Pick a theme and follow it one stop at a time.',
        )}
      />
      <div className="wrap body-section story-grid">
        {trails.map((s, i) => (
          <article key={s.id}>
            <Image
              unoptimized
              src={image(s.art)}
              width={700}
              height={440}
              loading={i > 1 ? 'lazy' : 'eager'}
              alt=""
            />
            <Link href={`/stories/${s.id}`}>
              <span className="story-chip">
                <Route size={18} />
                {s.stops.length} {t('محطات', 'stops')}
              </span>
              <div>
                <h2>{txt(s.title)}</h2>
                <p>{txt(s.intro)}</p>
                <span className="text-link">
                  {t('ابدأ المسار', 'Start trail')}
                  <Arrow />
                </span>
              </div>
            </Link>
            <Save href={`/stories/${s.id}`} compact />
          </article>
        ))}
      </div>
    </>
  );
}
export function Story({ id }: { id: string }) {
  const { txt, t } = usePortal();
  const trail = trails.find((s) => s.id === id)!;
  const [index, setStep] = useState(0);
  const length = trail.stops.length;
  const readingStart = useRef<HTMLDivElement>(null);
  function setIndex(value: number) {
    setStep(value);
    const target = readingStart.current;
    if (target && target.getBoundingClientRect().top < 0) target.scrollIntoView({ block: 'start' });
  }
  const e = eventById[trail.stops[index]];
  const material = e && materialsFor(e.id)[0];
  return (
    <>
      <Masthead
        title={txt(trail.title)}
        art={trail.art}
        parent={['/stories', t('المسارات القصصية', 'Story trails')]}
        action={<Save href={`/stories/${id}`} />}
      />
      <div className="body-section wrap">
        <div ref={readingStart} className="trail-tools">
          <div>
            <strong>
              {index === length
                ? t('اكتمل المسار', 'Trail complete')
                : `${t('المحطة', 'Stop')} ${index + 1} ${t('من', 'of')} ${length}`}
            </strong>
            <nav className="trail-steps" aria-label={t('محطات القصة', 'Story stops')}>
              {trail.stops.map((s, i) => (
                <button
                  key={s}
                  title={txt(eventById[s]!.title)}
                  aria-label={txt(eventById[s]!.title)}
                  aria-current={i === index ? 'step' : undefined}
                  onClick={() => setIndex(i)}
                  className={i <= index ? 'done' : ''}
                />
              ))}
            </nav>
          </div>
          <Link href={'/map/route/' + id} className="text-link">
            <Map size={19} />
            {t('على الخريطة', 'View on map')}
          </Link>
        </div>
        {e ? (
          <>
            <article className="story-stop" aria-live="polite">
              <Figure event={e} />
              <div className="reading">
                <Eyebrow>
                  <span>
                    {e.year}
                    {t('م', '')}
                  </span>
                  <Link href={'/map/' + e.place}>
                    <MapPin size={17} />
                    {txt(places[e.place].name)}
                  </Link>
                </Eyebrow>
                <h2>{txt(e.title)}</h2>
                <p>{txt(e.text)}</p>
                <p>{txt(e.effect)}</p>
                <div className="inline-actions">
                  <Link href={`/event/${e.id}`} className="text-link">
                    {t('بطاقة الحدث', 'Event record')}
                    <Arrow size={17} />
                  </Link>
                  {material && (
                    <Link href={'/library/' + material.id} className="text-link">
                      <ScrollText size={16} />
                      {t('من الأرشيف', 'From the archive')}
                    </Link>
                  )}
                </div>
                <div className="story-buttons">
                  <button className="btn btn-line" disabled={index === 0} onClick={() => setIndex(index - 1)}>
                    <ChevronRight size={19} className="point-forward" />
                    {t('السابق', 'Previous')}
                  </button>
                  <button className="btn btn-green" onClick={() => setIndex(index + 1)}>
                    {index === length - 1 ? t('إنهاء المسار', 'Finish trail') : t('المحطة التالية', 'Next stop')}
                    <ArrowLeft size={20} className="point-forward" />
                  </button>
                </div>
              </div>
            </article>
            <References items={e.sources.map((k) => sources[k])} />
          </>
        ) : (
          <section className="conclusion">
            <Flag size={36} />
            <h2>{t('وصلت إلى نهاية المسار', 'You’ve reached the end')}</h2>
            <p>{txt(trail.end)}</p>
            <div className="inline-actions">
              <Link className="btn btn-green" href="/lab">
                {t('اختبر معرفتك', 'Test your knowledge')}
                <Arrow />
              </Link>
              <button className="btn btn-line" onClick={() => setIndex(0)}>
                <RotateCcw size={17} />
                {t('أعد الرحلة', 'Restart trail')}
              </button>
            </div>
            <Link href="/stories" className="text-link">
              {t('مسارات أخرى', 'More trails')}
              <Arrow />
            </Link>
          </section>
        )}
      </div>
    </>
  );
}
