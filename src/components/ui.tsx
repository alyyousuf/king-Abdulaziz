'use client';

import Image from 'next/image';
import Link from 'next/link';
import { type CSSProperties, type ReactNode, useEffect, useRef, useId } from 'react';
import {
  ArrowLeft,
  ArrowUpLeft,
  Bookmark,
  BookMarked,
  Check,
  ChevronLeft,
  ExternalLink,
  FileSearch,
  History,
  Link2,
  LoaderCircle,
  MapPin,
  Milestone,
  Search,
  UserRound,
  X,
  type LucideIcon,
} from 'lucide-react';
import { image, thumbnail, type Citation } from '@/data/atlas';
import { asset } from '@/lib/assets';
import { labels, type SearchEntry } from '@/lib/catalog';
import { usePortal } from './provider';

export function Brand() {
  const { t } = usePortal();
  return (
    <Link href="/" className="brand" aria-label={t('بوابة الملك المؤسس، الرئيسية', 'Founding King Portal, Home')}>
      <Image unoptimized width="53" height="58" src={asset('/assets/icon.svg')} alt="" />
      <span>
        <strong lang="ar" dir="rtl">
          بوابة الملك المؤسس
        </strong>
        <small lang="en" dir="ltr">
          FOUNDING KING PORTAL
        </small>
      </span>
    </Link>
  );
}
export function Arrow({ size = 20 }: { size?: number }) {
  return <ArrowLeft className="point-forward" size={size} strokeWidth={1.7} aria-hidden />;
}
export function Star() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
      <path
        d="M12 0.9 15.2 4.3H19.7V8.8L23.1 12 19.7 15.2V19.7H15.2L12 23.1 8.8 19.7H4.3V15.2L.9 12 4.3 8.8V4.3H8.8Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path fill="currentColor" d="M12 5.7 13.9 10 18.3 12 13.9 14 12 18.3 10.1 14 5.7 12 10.1 10Z" />
    </svg>
  );
}
export function Flourish() {
  return (
    <i className="flourish" aria-hidden>
      <b />
      <b />
      <b />
    </i>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <Flourish />
      {children}
    </div>
  );
}
export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="section-title">
      <span />
      <Star />
      {children}
      <Star />
      <span />
    </h2>
  );
}
export function Masthead({
  title,
  description,
  art = 'horizon',
  parent,
  action,
}: {
  title: string;
  description?: string;
  art?: string;
  parent?: [string, string];
  action?: ReactNode;
}) {
  const { t } = usePortal();
  return (
    <section className="masthead" style={{ '--mast-art': `url('${image(art)}')` } as CSSProperties}>
      <div className="wrap">
        <div>
          <nav aria-label={t('مسار الصفحة', 'Breadcrumbs')} className="crumbs">
            <Link href="/">{t('الرئيسية', 'Home')}</Link>
            <ChevronLeft size={14} className="point-forward" />
            {parent && (
              <>
                <Link href={parent[0]}>{parent[1]}</Link>
                <ChevronLeft size={14} className="point-forward" />
              </>
            )}
            <span>{title}</span>
          </nav>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {action && <div className="head-actions">{action}</div>}
      </div>
    </section>
  );
}
export function Save({ href, compact = false }: { href: string; compact?: boolean }) {
  const { t, toggleSave, saved, ready, pending } = usePortal();
  const active = saved.includes(href),
    loading = pending.includes(href);
  const title = active ? t('إزالة من المحفوظات', 'Remove from saved') : t('حفظ في المحفوظات', 'Add to saved');
  return (
    <button
      type="button"
      className={`${compact ? 'round-save' : 'soft-button'} ${active ? 'is-saved' : ''}`}
      title={title}
      aria-label={title}
      aria-pressed={active}
      onClick={() => toggleSave(href)}
      disabled={!ready || loading}
    >
      {loading ? (
        <LoaderCircle size={18} className="spinner" />
      ) : (
        <Bookmark size={compact ? 18 : 19} fill={active ? 'currentColor' : 'none'} />
      )}
      {!compact && (active ? t('محفوظ', 'Saved') : t('حفظ', 'Save'))}
    </button>
  );
}
export function CopyLink({ href }: { href?: string }) {
  const { t, notify } = usePortal();
  async function copy() {
    const url = href ? new URL(href, location.origin).href : location.href;
    try {
      if (!navigator.clipboard) throw new Error();
      await navigator.clipboard.writeText(url);
      notify(t('نُسخ رابط الصفحة', 'Page link copied'), true);
    } catch {
      window.prompt(t('انسخ الرابط', 'Copy the link'), url);
    }
  }
  return (
    <button className="soft-button" type="button" onClick={copy}>
      <Link2 size={19} />
      {t('نسخ الرابط', 'Copy link')}
    </button>
  );
}
export function References({ items }: { items: Citation[] }) {
  const { txt, t } = usePortal();
  return (
    <aside className="references">
      <h3>
        <BookMarked size={22} />
        {t('المصادر والمراجع', 'Sources and references')}
      </h3>
      {items.map((s, i) => (
        <a href={txt(s.links)} target="_blank" rel="noopener noreferrer" key={i}>
          <span>{i + 1}.</span>
          {txt(s.title)} <ExternalLink size={16} />
        </a>
      ))}
      <small>
        {t(
          'وصف تحريري مستند إلى المصادر أعلاه، بانتظار المراجعة العلمية المستقلة.',
          'Editorial description based on the sources above. Independent scholarly review is pending. English text is a translation.',
        )}
      </small>
    </aside>
  );
}
export function SearchBox({
  value,
  onChange,
  placeholder,
  autoFocus = false,
}: {
  value: string;
  onChange: (q: string) => void;
  placeholder: string;
  autoFocus?: boolean;
}) {
  const { t } = usePortal();
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);
  return (
    <div className="search-box">
      <Search size={22} />
      <input
        ref={ref}
        type="text"
        autoFocus={autoFocus}
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label={t('مسح البحث', 'Clear search')}
          onClick={() => {
            onChange('');
            ref.current?.focus();
          }}
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}
export function Empty({
  title,
  children,
  icon: Icon = FileSearch,
}: {
  title?: string;
  children?: ReactNode;
  icon?: LucideIcon;
}) {
  const { t } = usePortal();
  return (
    <div className="empty">
      <Icon size={36} strokeWidth={1.4} />
      <h3>{title ?? t('لا توجد نتائج مطابقة', 'No matching results')}</h3>
      {children ?? (
        <p>{t('جرّب كلمة أخرى أو غيّر خيارات التصفية.', 'Try a different term or change the filters.')}</p>
      )}
    </div>
  );
}
export function ResultsRow({ entry, saving = false }: { entry: SearchEntry; saving?: boolean }) {
  const { txt, open } = usePortal();
  const Icon = entry.kind === 'place' ? MapPin : entry.kind === 'person' ? UserRound : Milestone;
  return (
    <div className="result-row">
      <Link href={entry.href} onClick={() => open(null)}>
        {entry.picture ? (
          <Image unoptimized src={thumbnail(entry.picture)} width={68} height={60} alt="" loading="lazy" />
        ) : (
          <span className="result-icon">
            <Icon size={23} />
          </span>
        )}
        <span className="result-info">
          <small>
            {txt(labels[entry.kind])}
            {entry.date && (
              <>
                {' '}
                <i>•</i> {txt(entry.date)}
              </>
            )}
          </small>
          <strong>{txt(entry.title)}</strong>
        </span>
        {!saving && <ArrowUpLeft className="point-forward" size={19} />}
      </Link>
      {saving && <Save href={entry.href} compact />}
    </div>
  );
}
export function Overlay({
  title,
  onDismiss,
  children,
  styleName = '',
  icon: Icon = History,
}: {
  title: string;
  onDismiss: () => void;
  children: ReactNode;
  styleName?: string;
  icon?: LucideIcon;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const { t } = usePortal();
  useEffect(() => {
    const modal = ref.current;
    const previous = document.documentElement.style.overflow;
    modal?.showModal();
    document.documentElement.style.overflow = 'hidden';
    const focus = modal?.querySelector<HTMLElement>('[autofocus],input,textarea');
    focus?.focus({ preventScroll: true });
    return () => {
      document.documentElement.style.overflow = previous;
      modal?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={heading}
      className={`overlay ${styleName}`}
      onCancel={(event) => {
        event.preventDefault();
        onDismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="dialog-body">
        <header className="overlay-head">
          <h2 id={heading}>
            <Icon />
            {title}
          </h2>
          <button className="close" aria-label={t('إغلاق', 'Close')} onClick={onDismiss}>
            <X size={21} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}
export function FilterButton({
  active,
  action,
  children,
}: {
  active: boolean;
  action: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" className="filter-pill" aria-pressed={active} onClick={action}>
      {active && <Check size={15} />}
      {children}
    </button>
  );
}
