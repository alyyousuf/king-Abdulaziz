'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileText,
  Mail,
  MapPin,
  Newspaper,
  ScrollText,
  Video,
} from 'lucide-react';
import { places, thumbnail } from '@/data/atlas';
import { type Milestone } from '@/data/history';
import { formats, type Material, eventRecord, relatedPicture } from '@/data/archive';
import { usePortal } from './provider';
import { Arrow, Save } from './ui';

export function EventRows({ items }: { items: Milestone[] }) {
  const { txt, t } = usePortal();
  return (
    <div className="event-rows">
      {items.map((e) => (
        <div key={e.id} className="event-row">
          <Link href={'/event/' + e.id}>
            <Image unoptimized width={98} height={76} src={thumbnail(relatedPicture(e))} alt="" loading="lazy" />
            <div>
              <span className="meta">
                <b>
                  {e.year}
                  {t('م', '')}
                </b>
                <i />
                <MapPin size={14} />
                {txt(places[e.place].name)}
              </span>
              <h3>{txt(e.title)}</h3>
            </div>
            <Arrow size={20} />
          </Link>
          <Save href={'/event/' + e.id} compact />
        </div>
      ))}
    </div>
  );
}
export const mediaIcons = {
  document: ScrollText,
  photo: Camera,
  letter: Mail,
  book: BookOpen,
  recording: Video,
  press: Newspaper,
};
export function MediaCard({ item }: { item: Material }) {
  const { txt, t } = usePortal();
  const Icon = mediaIcons[item.type];
  const href = `/library/${item.id}`;
  return (
    <article className="media-card">
      <Link href={href}>
        <div className={'media-pic media-' + item.type}>
          <Image unoptimized width={410} height={285} loading="lazy" src={thumbnail(item.picture, 520)} alt="" />
          {!item.original && <span>{t('رابط للمصدر', 'External record')}</span>}
        </div>
        <div className="media-caption">
          <span className="meta">
            <Icon size={16} />
            {txt(formats[item.type])}
            <i />
            {txt(item.date)}
          </span>
          <h3>{txt(item.title)}</h3>
          <span className="card-more">
            {t('عرض المادة', 'View record')} <Arrow size={17} />
          </span>
        </div>
      </Link>
      <Save href={href} compact />
    </article>
  );
}
export function MediaShelf({ items }: { items: Material[] }) {
  const { t } = usePortal();
  if (!items.length) return null;
  return (
    <div className="shelf">
      <div className="row-heading">
        <h2>{t('من المكتبة الرقمية', 'From the digital library')}</h2>
        <Link className="text-link" href="/library">
          {t('كل المواد', 'All records')}
          <Arrow size={18} />
        </Link>
      </div>
      <div className="media-grid">
        {items.map((a) => (
          <MediaCard key={a.id} item={a} />
        ))}
      </div>
    </div>
  );
}
export function PairedNav({ prev, next }: { prev?: [string, string]; next?: [string, string] }) {
  const { t } = usePortal();
  return (
    <nav className="paired-nav">
      {prev ? (
        <Link href={prev[0]}>
          <ChevronRight className="point-forward" />
          <span>
            <small>{t('السابق', 'Previous')}</small>
            {prev[1]}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next[0]}>
          <span>
            <small>{t('التالي', 'Next')}</small>
            {next[1]}
          </span>
          <ChevronLeft className="point-forward" />
        </Link>
      )}
    </nav>
  );
}
export function Figure({ event }: { event: Milestone }) {
  const { t, txt } = usePortal();
  const picture = relatedPicture(event);
  const item = eventRecord(event);
  return (
    <figure className="history-figure">
      <Image unoptimized src={picture} alt={txt(event.title)} width={780} height={470} />
      <figcaption>
        {item ? (
          <Link href={'/library/' + item.id}>
            {txt(item.title)} · {txt(item.date)}
          </Link>
        ) : (
          t('رسم توضيحي، وليس صورة تاريخية', 'Illustration, not a historical photograph')
        )}
      </figcaption>
    </figure>
  );
}
export function EventJump({ event }: { event: Milestone }) {
  const { t, txt } = usePortal();
  return (
    <Link href={'/event/' + event.id} className="jump-row">
      <FileText size={22} />
      <span>
        <small>
          {t('الحدث المرتبط', 'Linked event')} · {event.year}
        </small>
        <strong>{txt(event.title)}</strong>
      </span>
      <Arrow size={19} />
    </Link>
  );
}
