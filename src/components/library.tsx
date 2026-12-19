'use client';

import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpenText,
  CheckCheck,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  PlayCircle,
  Scan,
  ScrollText,
  Search,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { archive, formats, formatKeys, type Material } from '@/data/archive';
import { events } from '@/data/history';
import { catalogByUrl, contains } from '@/lib/catalog';
import { usePortal } from './provider';
import { CopyLink, Empty, FilterButton, Masthead, Overlay, References, Save, SearchBox } from './ui';
import { EventRows, MediaCard, MediaShelf, mediaIcons, PairedNav } from './cards';

export function Library() {
  const { txt, t } = usePortal();
  const [type, setType] = useState('all');
  const [term, change] = useState('');
  const [order, sort] = useState('featured');
  const filtered = archive.filter((a) => {
    if (type !== 'all' && a.type !== type) return false;
    const rec = catalogByUrl.get('/library/' + a.id)!;
    return contains([...rec.title, ...rec.text, rec.keywords].join(' '), term);
  });
  // Compare like calendars, without assigning a display date to an undated item.
  const sortingYear = (a: Material) => {
    const known = a.date[1].match(/(?:18|19|20)\d{2}/);
    if (known) return Number(known[0]);
    const hijri = a.date[1].match(/(\d{4}) AH/);
    if (hijri) return 621.57 + Number(hijri[1]) * 0.970224;
    return null;
  };
  if (order !== 'featured')
    filtered.sort((a, c) => {
      const first = sortingYear(a);
      const second = sortingYear(c);
      if (first === null) return second === null ? 0 : 1;
      if (second === null) return -1;
      return (first - second) * (order === 'old' ? 1 : -1);
    });
  return (
    <>
      <Masthead
        title={t('المكتبة الرقمية', 'Digital library')}
        art="books"
        description={t(
          'تصفّح الصور والرسائل والوثائق، واقرأ النصوص في سياقها التاريخي.',
          'Browse photographs, correspondence and primary records in their historical context.',
        )}
      />
      <div className="wrap body-section library-page">
        <div className="tools-line">
          <SearchBox
            value={term}
            onChange={change}
            placeholder={t('ابحث في العناوين والتفريغات والمصادر…', 'Search titles, transcripts and sources…')}
          />
          <select
            className="select"
            value={order}
            aria-label={t('الترتيب', 'Sort by')}
            onChange={(e) => sort(e.target.value)}
          >
            <option value="featured">{t('المختارات أولاً', 'Featured first')}</option>
            <option value="old">{t('الأقدم أولاً', 'Oldest first')}</option>
            <option value="new">{t('الأحدث أولاً', 'Newest first')}</option>
          </select>
        </div>
        <div className="library-filters">
          <div className="filter-row" role="group" aria-label={t('تصنيف المواد', 'Format')}>
            <FilterButton active={type === 'all'} action={() => setType('all')}>
              {t('الكل', 'All')}
            </FilterButton>
            {formatKeys.map((key) => {
              const Icon = mediaIcons[key];
              return (
                <FilterButton key={key} active={type === key} action={() => setType(key)}>
                  <Icon size={16} />
                  {txt(formats[key])}
                </FilterButton>
              );
            })}
          </div>
          <small className="result-count" role="status">
            {t('عدد المواد: ', 'Records: ')}
            {filtered.length}
          </small>
        </div>
        {filtered.length ? (
          <div className="media-grid">
            {filtered.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <Empty icon={Search}>
            <button
              className="btn btn-line"
              onClick={() => {
                setType('all');
                change('');
              }}
            >
              {t('عرض جميع المواد', 'Show all')}
            </button>
          </Empty>
        )}
      </div>
    </>
  );
}
function Zoom({ item, close }: { item: Material; close: () => void }) {
  const { t, txt } = usePortal();
  const [level, zoom] = useState(1);
  return (
    <Overlay title={txt(item.title)} icon={Scan} styleName="viewer" onDismiss={close}>
      <div className="zoom-controls" dir="ltr">
        <button aria-label={t('تصغير', 'Zoom out')} disabled={level <= 1} onClick={() => zoom(level - 0.5)}>
          <ZoomOut size={21} />
        </button>
        <button onClick={() => zoom(1)} title={t('إعادة الضبط', 'Reset')}>
          {level * 100}%
        </button>
        <button aria-label={t('تكبير', 'Zoom in')} disabled={level >= 4} onClick={() => zoom(level + 0.5)}>
          <ZoomIn size={21} />
        </button>
        <a href={item.picture} download aria-label={t('تنزيل الصورة', 'Download image')}>
          <Download size={19} />
        </a>
      </div>
      <div className="zoom-area" dir="ltr" tabIndex={0}>
        <Image
          unoptimized
          width={1024}
          height={1350}
          src={item.picture}
          alt={txt(item.title)}
          style={{
            width: `${level * 100}%`,
            height: `${level * 100}%`,
            cursor: level === 1 ? 'zoom-in' : 'zoom-out',
          }}
          onClick={() => zoom(level === 1 ? 2 : 1)}
        />
      </div>
    </Overlay>
  );
}
export function RecordPage({ id }: { id: string }) {
  const { t, txt, ar } = usePortal();
  const [viewing, setView] = useState(false);
  const index = archive.findIndex((a) => a.id === id);
  const a = archive[index];
  const Icon = mediaIcons[a.type];
  const related = events.filter((e) => a.events.includes(e.id));
  const source = txt(a.source.links);
  const nav = (item?: Material): [string, string] | undefined =>
    item ? ['/library/' + item.id, txt(item.title)] : undefined;
  const more = archive.filter((item) => item !== a && item.events.some((e) => a.events.includes(e))).slice(0, 3);
  return (
    <>
      <Masthead
        title={txt(a.title)}
        art={a.original ? 'books' : 'learning'}
        parent={['/library', t('المكتبة الرقمية', 'Digital library')]}
        action={
          <>
            <Save href={'/library/' + id} />
            <CopyLink />
          </>
        }
      />
      <div className="wrap body-section">
        <article className="record-layout">
          <div className="facsimile">
            {a.original ? (
              <>
                <button
                  className="scan-trigger"
                  onClick={() => setView(true)}
                  aria-label={t('تكبير الصورة', 'Enlarge image')}
                >
                  <Image unoptimized width={960} height={1340} src={a.picture} alt={txt(a.title)} />
                  <span>
                    <Maximize2 size={18} />
                    {t('تكبير', 'Expand')}
                  </span>
                </button>
                <div className="scan-actions">
                  <button className="soft-button" onClick={() => setView(true)}>
                    <Scan size={18} />
                    {t('عرض كامل', 'Full view')}
                  </button>
                  <a href={a.picture} download className="soft-button">
                    <Download size={18} />
                    {t('تنزيل النسخة', 'Download copy')}
                  </a>
                </div>
              </>
            ) : (
              <>
                <Image unoptimized width={960} height={1340} src={a.picture} alt="" />
                <small>
                  {t('غلاف توضيحي مولّد، وليس صورة من المصدر.', 'AI-generated cover, not part of the original.')}
                </small>
                <a href={source} target="_blank" rel="noopener noreferrer" className="btn btn-green">
                  {a.type === 'recording' ? <PlayCircle size={21} /> : <BookOpenText size={21} />}
                  {a.type === 'recording'
                    ? t('شاهد التسجيل لدى الناشر', 'Watch at source')
                    : t('اقرأ لدى الناشر', 'Read at source')}
                  <ExternalLink size={17} />
                </a>
              </>
            )}
          </div>
          <div className="reading">
            <div className="event-stamp">
              <span>
                <Icon size={19} />
                {txt(formats[a.type])}
              </span>
              <span>{txt(a.date)}</span>
            </div>
            {a.transcript && (
              <section className="transcript">
                <h2>
                  <ScrollText />
                  {t('التفريغ النصي', 'Original Arabic text')}
                </h2>
                <small>
                  {t('مقتطف من الأصل · ليس تفريغاً كاملاً', 'Selected excerpt · not a full transcription')}
                </small>
                <blockquote lang="ar" dir="rtl">
                  {a.transcript}
                </blockquote>
                {!ar && (
                  <>
                    <h3>English translation</h3>
                    <p>{a.translation}</p>
                  </>
                )}
              </section>
            )}
            <h2>
              {a.transcript
                ? t('الشرح والسياق التاريخي', 'Interpretation and context')
                : t('وصف المادة', 'About this record')}
            </h2>
            <p>{txt(a.text)}</p>
            {a.definition && (
              <div className="glossary">
                <h3>
                  <FileText size={19} />
                  {t('إضاءة على المصطلح', 'Glossary')}
                </h3>
                <p>{txt(a.definition)}</p>
              </div>
            )}
            <div className="rights">
              <h3>
                <ShieldCheck size={20} />
                {t('حقوق الاستخدام', 'Usage rights')}
              </h3>
              <p>
                {a.rights
                  ? txt(a.rights)
                  : a.original
                    ? t(
                        'ملكية عامة بحسب بطاقة ويكيميديا كومنز. النسخة المعروضة مضغوطة للويب. راجع بيانات المصدر وشروط الاستخدام في بلدك قبل إعادة النشر.',
                        'Marked public domain on Wikimedia Commons. The display copy is compressed for the web. Check source details and local conditions before reuse.',
                      )
                    : t(
                        'رابط خارجي للقراءة لدى الناشر. تسري على المادة شروط صاحب المصدر.',
                        'External reading link. The publisher’s terms apply.',
                      )}
              </p>
              {a.id === 'masmak-museum' && (
                <a
                  className="text-link"
                  href="https://creativecommons.org/licenses/by-sa/1.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CC BY-SA 1.0 <ExternalLink size={15} />
                </a>
              )}
              <span className="status-line">
                <CheckCheck size={17} />
                {a.original
                  ? t('مصدر مصوّر · موصوف فهرسيًا', 'Visual source · catalogued')
                  : t('إحالة إلى فهرس الناشر', 'Publisher catalogue link')}
              </span>
            </div>
            <References items={a.reference ? [a.source, a.reference] : [a.source]} />
          </div>
        </article>
        {related.length > 0 && (
          <section className="shelf">
            <div className="row-heading">
              <h2>{t('الأحداث المرتبطة', 'Related events')}</h2>
              <Link href="/timeline" className="text-link">
                {t('الخط الزمني', 'Timeline')}
              </Link>
            </div>
            <EventRows items={related} />
          </section>
        )}
        {more.length > 0 && <MediaShelf items={more} />}
        <PairedNav prev={nav(archive[index - 1])} next={nav(archive[index + 1])} />
      </div>
      {viewing && <Zoom item={a} close={() => setView(false)} />}
    </>
  );
}
