'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { b, chapters, image } from '@/data/atlas';
import { usePortal } from './provider';
import { Arrow, Eyebrow, SectionTitle } from './ui';
import { sections } from './navigation';

const covers = [
  {
    art: 'heritage',
    kicker: b('سيرة ملك وذاكرة وطن', 'A king’s life, a nation’s memory'),
    title: b('بوابة الملك المؤسس', 'The Founding King'),
    description: b(
      'منصة وطنية رقمية لحفظ وتوثيق وإحياء سيرة الملك عبدالعزيز بن عبدالرحمن آل سعود وتاريخ تأسيس المملكة العربية السعودية.',
      'A digital journey through the life of King Abdulaziz bin Abdulrahman Al Saud and the founding of Saudi Arabia.',
    ),
    action: b('ابدأ الرحلة', 'Start the journey'),
    href: '/journey',
  },
  {
    art: 'horizon',
    kicker: b('الرياض · 1902م', 'Riyadh · 1902'),
    title: b('استرداد الرياض', 'Return to Riyadh'),
    description: b(
      'اكتشف حكاية العودة إلى الرياض، من انطلاق الرحلة في الكويت إلى لحظة التقاء التاريخ بالمكان في قصر المصمك.',
      'Follow the journey from Kuwait to the moment that changed the story of Riyadh at Al Masmak Palace.',
    ),
    action: b('استكشف الحدث', 'Explore the event'),
    href: '/event/masmak',
  },
  {
    art: 'passage',
    kicker: b('المسارات القصصية', 'Story trails'),
    title: b('رحلة التوحيد', 'The road to unity'),
    description: b(
      'من واحات نجد إلى موانئ الخليج والبحر الأحمر، تتبّع مدن المملكة في مسار يربط الأحداث بالأماكن.',
      'From the oases of Najd to the ports of the Gulf and Red Sea, follow the changing map of the Kingdom.',
    ),
    action: b('اتبع المسار', 'Follow the trail'),
    href: '/stories/coasts',
  },
  {
    art: 'books',
    kicker: b('المكتبة الرقمية', 'Digital library'),
    title: b('الوثيقة تتحدث', 'Inside the archive'),
    description: b(
      'اقرأ الأمر الملكي بتوحيد المملكة كما نشرته أم القرى في سبتمبر 1932م، وتعرّف إلى الحكاية وراء سطوره.',
      'Read the royal order of unification as published in September 1932 and discover the story behind its words.',
    ),
    action: b('اقرأ الوثيقة', 'Read the document'),
    href: '/library/decree',
  },
];
function Hero() {
  const { t, txt, open, ar } = usePortal();
  const [index, go] = useState(0);
  const cover = covers[index];
  const change = (n: number) => go((n + covers.length) % covers.length);
  return (
    <section
      className={'hero' + (index ? ' other-cover' : '')}
      aria-roledescription={t('معرض', 'Carousel')}
      aria-label={t('مختارات البوابة', 'Portal highlights')}
    >
      <picture className="hero-art">
        {index === 0 && <source media="(max-width: 760px)" srcSet={image('mobile')} />}
        <img
          alt={
            index === 0
              ? t(
                  'رسم توضيحي رمزي للملك عبدالعزيز أمام مبانٍ من الرياض القديمة، وليس صورة تاريخية',
                  'A symbolic illustration of King Abdulaziz before old Riyadh buildings, not a historical photograph',
                )
              : ''
          }
          src={image(cover.art)}
          fetchPriority="high"
        />
      </picture>
      <div className="hero-shade" />
      <div className="hero-pattern" />
      <div className="wrap hero-inner">
        <div className="hero-copy" aria-live="polite" aria-atomic="true">
          <Eyebrow>{txt(cover.kicker)}</Eyebrow>
          <h1>{txt(cover.title)}</h1>
          <p>{txt(cover.description)}</p>
          <div className="hero-actions">
            <Link href={cover.href} className="btn btn-gold">
              {txt(cover.action)}
              <Arrow size={22} />
            </Link>
            <button className="btn btn-outline" onClick={() => open('assistant')}>
              <Sparkles size={21} strokeWidth={1.65} />
              {t('المساعد المعرفي', 'Knowledge guide')}
            </button>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="carousel-controls" dir="ltr">
            <button
              aria-label={t('الشريحة التالية', 'Previous slide')}
              onClick={() => change(index + (ar ? 1 : -1))}
            >
              <ArrowLeft />
            </button>
            <button aria-label={t('الشريحة السابقة', 'Next slide')} onClick={() => change(index + (ar ? -1 : 1))}>
              <ArrowRight />
            </button>
            <div className="slide-meter">
              <span>0{index + 1}</span>
              <div>
                {covers.map((s, i) => (
                  <button
                    key={s.art}
                    type="button"
                    aria-current={i === index ? 'true' : undefined}
                    aria-label={txt(s.title)}
                    className={i === index ? 'lit' : ''}
                    onClick={() => go(i)}
                  />
                ))}
              </div>
              <span>04</span>
            </div>
          </div>
          <a
            href="#explore"
            className="scroll-cue"
            aria-label={t('مرر لاستكشاف البوابة', 'Scroll to explore the portal')}
          >
            <span />
            <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
function Explore() {
  const { t, txt, open } = usePortal();
  return (
    <section id="explore" className="explore">
      <div className="wrap">
        <SectionTitle>{t('استكشف البوابة', 'Explore the portal')}</SectionTitle>
        <div className="module-grid">
          {sections.map((s) => {
            const Icon = s.icon;
            const inner = (
              <>
                <Image unoptimized src={image(s.art)} loading="eager" width={310} height={360} alt="" />
                <span className="module-icon">
                  <Icon strokeWidth={1.6} />
                </span>
                <span className="module-label">
                  {txt(s.title)}
                  <Arrow size={18} />
                </span>
              </>
            );
            return s.href === '#assistant' ? (
              <button key={s.href} className="module" onClick={() => open('assistant')}>
                {inner}
              </button>
            ) : (
              <Link key={s.href} className="module" href={s.href}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Journey() {
  const { t, txt } = usePortal();
  const [step, choose] = useState(0);
  const chapter = chapters[step];
  return (
    <section className="home-journey wrap">
      <div className="row-heading">
        <h2>{t('رحلة الملك المؤسس', 'The King’s journey')}</h2>
        <Link className="text-link" href="/timeline">
          {t('الخط الزمني الكامل', 'Full timeline')}
          <Arrow size={18} />
        </Link>
      </div>
      <div className="chapter-switcher" role="group" aria-label={t('محطات السيرة', 'Biography chapters')}>
        {chapters.map((c, i) => (
          <button aria-pressed={i === step} onClick={() => choose(i)} key={c.id}>
            <span dir="ltr">{c.years}</span>
            <i />
            {txt(c.title)}
          </button>
        ))}
      </div>
      <div className="feature-box">
        <div className="feature-picture">
          <Image
            unoptimized
            src={step === 3 ? image('29') : image(chapter.art)}
            loading="lazy"
            width={780}
            height={438}
            alt=""
          />
        </div>
        <div aria-live="polite">
          <Eyebrow>
            {t('المحطة', 'Chapter')} 0{step + 1}
          </Eyebrow>
          <h3>{txt(chapter.title)}</h3>
          <p>{txt(chapter.intro)}</p>
          <Link className="btn btn-green" href={`/journey/${chapter.id}`}>
            {t('استكشف المحطة', 'Explore chapter')}
            <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
function ArchiveFeature() {
  const { t } = usePortal();
  return (
    <section className="home-document" style={{ '--paper': `url('${image('29')}')` } as CSSProperties}>
      <div className="wrap">
        <div>
          <Eyebrow>{t('الوثيقة تتحدث', 'Inside the document')}</Eyebrow>
          <h2>{t('الأمر الملكي بتوحيد المملكة', 'The royal order of unification')}</h2>
          <p>
            {t(
              'اقرأ نص المادة الأولى من الأمر الملكي رقم 2716 في صفحته الأصلية من صحيفة أم القرى، العدد 406.',
              'Read Article One of Royal Order No. 2716 on the original page of Umm al-Qura, issue 406.',
            )}
          </p>
          <Link className="btn btn-gold" href="/library/decree">
            {t('تصفّح الوثيقة', 'View document')}
            <Arrow />
          </Link>
        </div>
        <div className="newspaper" aria-hidden />
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <Hero />
      <Explore />
      <Journey />
      <ArchiveFeature />
    </>
  );
}
