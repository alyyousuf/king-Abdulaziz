'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Bookmark, ChevronDown, ChevronLeft, Globe2, House, Menu, Search } from 'lucide-react';
import { chapters } from '@/data/atlas';
import { withoutBasePath } from '@/lib/assets';
import { Brand, Overlay } from './ui';
import { usePortal } from './provider';
import { about, extras, journey, sections, type Destination } from './navigation';

function NavItem({ item, onClick }: { item: Destination; onClick?: () => void }) {
  const { txt, open } = usePortal();
  const inside = (
    <>
      <item.icon size={19} />
      {txt(item.title)}
    </>
  );
  return item.href === '#assistant' ? (
    <button
      onClick={() => {
        onClick?.();
        open('assistant');
      }}
    >
      {inside}
    </button>
  ) : (
    <Link href={item.href} onClick={onClick}>
      {inside}
    </Link>
  );
}
export function Header() {
  const { t, txt, ar, open, layer, switchLanguage, saved } = usePortal();
  const path = withoutBasePath(usePathname());
  const home = path === '/';
  const [dropdown, setDropdown] = useState<'biography' | 'more' | null>(null);
  const nav = useRef<HTMLElement>(null);
  const close = () => setDropdown(null);
  useEffect(() => {
    if (!dropdown) return;
    const outside = (event: Event) => {
      if (!nav.current?.contains(event.target as Node)) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', key);
    };
  }, [dropdown]);
  const here = (href: string) => path.startsWith(href) || (href === '/timeline' && path.startsWith('/event/'));
  const menuButton = (id: 'biography' | 'more', title: string, active: boolean) => (
    <button
      aria-expanded={dropdown === id}
      aria-controls={dropdown === id ? id : undefined}
      className={active ? 'nav-item active' : 'nav-item'}
      onClick={() => setDropdown(dropdown === id ? null : id)}
    >
      {title}
      <ChevronDown size={15} />
    </button>
  );
  return (
    <>
      <a className="skip" href="#main">
        {t('الانتقال إلى المحتوى', 'Skip to content')}
      </a>
      <header className={'site-header' + (home ? ' over-image' : '')}>
        <div className="header-inner wrap">
          <Brand />
          <nav className="desktop-nav" ref={nav} aria-label={t('التنقل الرئيسي', 'Primary navigation')}>
            <Link
              href="/"
              className={'nav-item' + (home ? ' active' : '')}
              onClick={close}
              aria-current={home ? 'page' : undefined}
            >
              {t('الرئيسية', 'Home')}
            </Link>
            <div className="nav-dropdown">
              {menuButton('biography', t('سيرة الملك', 'Biography'), here('/journey') || here('/person'))}
              {dropdown === 'biography' && (
                <div className="drop-list life-drop" id="biography">
                  <NavItem item={journey} onClick={close} />
                  {chapters.map((c, i) => (
                    <Link href={`/journey/${c.id}`} onClick={close} key={c.id}>
                      <span>0{i + 1}</span>
                      {txt(c.title)}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {sections.slice(0, 3).map((s) => (
              <Link
                href={s.href}
                key={s.href}
                className={'nav-item' + (here(s.href) ? ' active' : '')}
                onClick={close}
              >
                {txt(s.title)}
              </Link>
            ))}
            <div className="nav-dropdown">
              {menuButton('more', t('المزيد', 'More'), ['/sources', '/stories', '/lab', '/about'].some(here))}
              {dropdown === 'more' && (
                <div className="drop-list" id="more">
                  {extras.map((item) => (
                    <NavItem key={item.href} item={item} onClick={close} />
                  ))}
                </div>
              )}
            </div>
          </nav>
          <div className="utilities">
            <button
              className="tool-icon"
              onClick={() => open('search')}
              title={t('بحث', 'Search')}
              aria-label={t('بحث في البوابة', 'Search the portal')}
            >
              <Search />
            </button>
            <Link
              className="tool-icon bookmarks-link"
              href="/saved"
              title={t('المحفوظات', 'Saved')}
              aria-label={t('المحفوظات', 'Saved')}
            >
              <Bookmark />
              {!!saved.length && <i />}
            </Link>
            <span className="head-line" />
            <button
              className="language"
              onClick={switchLanguage}
              aria-label={ar ? 'English' : 'العربية'}
              lang={ar ? 'en' : 'ar'}
            >
              <Globe2 size={20} />
              <span>{ar ? 'EN' : 'عربي'}</span>
            </button>
            <button
              className="mobile-menu tool-icon"
              onClick={() => open('menu')}
              aria-label={t('القائمة', 'Menu')}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      {layer === 'menu' && (
        <Overlay title={t('القائمة', 'Menu')} icon={Menu} styleName="menu-dialog" onDismiss={() => open(null)}>
          <nav className="mobile-nav">
            <Link href="/" onClick={() => open(null)}>
              <House size={19} />
              {t('الرئيسية', 'Home')}
            </Link>
            {[journey, ...sections, ...extras.slice(3)].map((item) => (
              <NavItem key={item.href} item={item} onClick={() => open(null)} />
            ))}
            <Link href="/saved" onClick={() => open(null)}>
              <Bookmark size={19} />
              {t('المحفوظات', 'Saved')}
            </Link>
            <button onClick={switchLanguage}>
              <Globe2 size={19} />
              {ar ? 'English' : 'العربية'}
            </button>
          </nav>
        </Overlay>
      )}
    </>
  );
}

export function Footer() {
  const { t, txt, open } = usePortal();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Brand />
            <p>
              {t(
                'منصة معرفية لحفظ سيرة الملك عبدالعزيز وتاريخ تأسيس المملكة العربية السعودية للأجيال.',
                'An educational portal preserving the life of King Abdulaziz and the founding of Saudi Arabia for future generations.',
              )}
            </p>
          </div>
          <div className="footer-links">
            {[journey, ...sections.slice(0, 3)].map((item) => (
              <Link key={item.href} href={item.href}>
                {txt(item.title)}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            {sections.slice(3, 5).map((item) => (
              <Link key={item.href} href={item.href}>
                {txt(item.title)}
              </Link>
            ))}
            <button onClick={() => open('assistant')}>{txt(sections[5].title)}</button>
            <Link href="/saved">{t('المحفوظات', 'Saved items')}</Link>
          </div>
          <div className="footer-links">
            <Link href="/about">{txt(about.title)}</Link>
            <Link href="/about#governance">{t('المنهجية والحوكمة', 'Editorial standards')}</Link>
            <Link href="/sources">{t('المصادر والحقوق', 'Sources and rights')}</Link>
            <Link href="/about#partnership">
              {t('فرص الشراكة', 'Partnerships')} <ChevronLeft className="point-forward" size={15} />
            </Link>
          </div>
          <button
            className="back-top"
            aria-label={t('العودة لأعلى الصفحة', 'Back to top')}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={19} />
          </button>
        </div>
        <div className="footer-bottom">
          <span>
            {t(
              'بوابة الملك المؤسس · مشروع معرفي مستقل',
              'Founding King Portal · An independent educational project',
            )}
          </span>
          <span>
            {t('فكرة وتطوير: ', 'Concept and development: ')}
            <strong>{t('علي يوسف', 'Ali Youssef')}</strong>
          </span>
        </div>
      </div>
    </footer>
  );
}
