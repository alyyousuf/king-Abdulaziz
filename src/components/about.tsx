'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowUpLeft,
  BadgeCheck,
  Bookmark,
  BookOpen,
  ChevronDown,
  CircleCheck,
  ExternalLink,
  Flower2,
  GraduationCap,
  Landmark,
  LoaderCircle,
  Network,
  ScanText,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { b, image, placeKeys, sources } from '@/data/atlas';
import { events } from '@/data/history';
import { archive } from '@/data/archive';
import { units, trails } from '@/data/learning';
import { catalogByUrl, labels, type SearchEntry } from '@/lib/catalog';
import { asset, IS_STATIC_EXPORT, PARTNERSHIP_EMAIL, PARTNERSHIP_ENDPOINT } from '@/lib/assets';
import { usePortal } from './provider';
import { Arrow, Eyebrow, Empty, FilterButton, Masthead, ResultsRow, SectionTitle } from './ui';

const goals = [
  {
    icon: BookOpen,
    title: b('معرفة موثّقة', 'Documented knowledge'),
    text: b(
      'جمع شواهد السيرة وإتاحة مراجعها. يمكن للباحث الانتقال من الحدث إلى الوثيقة ومقارنة روايات المصادر.',
      'Bring records together so researchers can move from an event to original evidence and compare accounts.',
    ),
  },
  {
    icon: Landmark,
    title: b('الذاكرة الوطنية', 'National memory'),
    text: b(
      'إبراز قصة التوحيد وحفظ الذاكرة الوطنية. يستكشف الزائر علاقة مدن المملكة بتاريخها على الخريطة.',
      'Preserve the story of unification and help visitors explore the ties between towns and their history on the map.',
    ),
  },
  {
    icon: GraduationCap,
    title: b('التعلّم التفاعلي', 'Active learning'),
    text: b(
      'مساندة الطلاب والمعلمين بأسئلة مرتبطة بالأحداث، ومهام بحثية وأوراق عمل تعلّم قراءة المصادر.',
      'Support teachers and students with evidence-based questions, research activities and worksheets.',
    ),
  },
  {
    icon: Network,
    title: b('تقنية تخدم التاريخ', 'Technology for history'),
    text: b(
      'تقديم مسارات بصرية للشباب وربط محتواها في فهرس قابل للنمو. يوجّه المساعد الزائر إلى المصادر ولا يحل محلّها.',
      'Offer young readers visual trails and an extensible catalogue. The guide directs people to sources rather than replacing them.',
    ),
  },
];
const targets = [
  {
    label: b('الأحداث التاريخية', 'Historical events'),
    current: events.length,
    target: '50 – 80',
    href: '/timeline',
  },
  {
    label: b('مواد المكتبة الموصوفة', 'Catalogued records'),
    current: archive.length,
    target: '300 – 500',
    href: '/library',
  },
  {
    label: b('المواقع التاريخية', 'Historical locations'),
    current: placeKeys.length,
    target: '20 – 30',
    href: '/map',
  },
  { label: b('المسارات القصصية', 'Story trails'), current: trails.length, target: '5', href: '/stories' },
  { label: b('الوحدات التعليمية', 'Learning units'), current: units.length, target: '10', href: '/lab' },
];
const processSteps = [
  b('الحصر والاستلام', 'Inventory and intake'),
  b('فحص الحقوق', 'Rights review'),
  b('الرقمنة', 'Digitisation'),
  b('التفريغ النصي', 'Transcription'),
  b('التحقق العلمي', 'Scholarly review'),
  b('الوصف والربط', 'Description and linking'),
  b('النشر والتحديث المستمر', 'Publication and updates'),
];
const candidates = [
  b('دارة الملك عبدالعزيز', 'King Abdulaziz Foundation (Darah)'),
  b('مكتبة الملك عبدالعزيز العامة', 'King Abdulaziz Public Library'),
  b('مركز الملك عبدالعزيز الثقافي العالمي (إثراء)', 'King Abdulaziz Center for World Culture (Ithra)'),
  b('وزارة الثقافة', 'Ministry of Culture'),
  b('هيئة التراث', 'Heritage Commission'),
  b('هيئة المكتبات', 'Libraries Commission'),
  b('هيئة المتاحف', 'Museums Commission'),
  b('وزارة التعليم', 'Ministry of Education'),
  b('الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا)', 'Saudi Data and AI Authority (SDAIA)'),
  b('مؤسسة محمد بن سلمان (مسك)', 'Mohammed bin Salman Foundation (Misk)'),
];
const interests = {
  collection: b('إتاحة وثائق أو مواد أرشيفية', 'Archive access'),
  review: b('مراجعة تاريخية أو بحثية', 'Scholarly review'),
  technology: b('تطوير تقني ورقمنة', 'Technology and digitisation'),
  learning: b('تعاون تعليمي', 'Education'),
  support: b('تبنّي المشروع ودعم استدامته', 'Adoption and funding'),
};
const DRAFTS_KEY = 'founder-partnership-drafts-v1';
type PartnershipTicket = { reference: string; local: boolean; saved: boolean; mailto?: string };
function localReference(prefix: string) {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replaceAll('-', '').slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${random.toUpperCase()}`;
}
function Partnership() {
  const { t, txt } = usePortal();
  const [busy, setBusy] = useState(false);
  const [ticket, setTicket] = useState<PartnershipTicket | null>(null);
  const [error, report] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const read = (key: string) => String(form.get(key) ?? '').trim();
    const organization = read('organization');
    const email = read('email').toLowerCase();
    const interest = read('interest');
    const message = read('message');
    setBusy(true);
    report('');
    try {
      if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        email.length > 240 ||
        organization.length < 2 ||
        organization.length > 120 ||
        message.length < 10 ||
        message.length > 2000 ||
        !(interest in interests)
      ) {
        report(
          t('تحقق من اسم الجهة والبريد وتفاصيل المقترح.', 'Please check the organisation, email and proposal.'),
        );
        return;
      }
      const payload = { organization, email, interest, message };
      if (IS_STATIC_EXPORT && !PARTNERSHIP_ENDPOINT) {
        // Static hosts have no server-side inbox. Keep the draft locally and,
        // if configured, offer an email copy to the project's address.
        const reference = localReference('D');
        const subject = `${t('مقترح شراكة', 'Partnership proposal')} — ${organization} — ${reference}`;
        const interestLabel = txt(interests[interest as keyof typeof interests]);
        const body = [
          `${t('المرجع المحلي', 'Local reference')}: ${reference}`,
          `${t('اسم الجهة', 'Organisation')}: ${organization}`,
          `${t('البريد الإلكتروني', 'Email')}: ${email}`,
          `${t('مجال الشراكة', 'Area of collaboration')}: ${interestLabel}`,
          `${t('تفاصيل المقترح', 'Proposal')}:`,
          message,
        ].join('\n');
        const mailto = PARTNERSHIP_EMAIL
          ? `mailto:${PARTNERSHIP_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
          : undefined;
        let saved = false;
        try {
          const raw = window.localStorage.getItem(DRAFTS_KEY);
          const previous: unknown = raw ? JSON.parse(raw) : [];
          const list = Array.isArray(previous) ? previous.slice(0, 9) : [];
          window.localStorage.setItem(
            DRAFTS_KEY,
            JSON.stringify([{ reference, ...payload, savedAt: new Date().toISOString() }, ...list]),
          );
          saved = true;
        } catch {
          saved = false;
        }
        if (!saved && !mailto) {
          report(
            t(
              'تعذّر حفظ المسودة في هذا المتصفح. اسمح بالتخزين المحلي أو استخدم البريد للتواصل.',
              'The draft could not be saved in this browser. Allow local storage or contact the project by email.',
            ),
          );
          return;
        }
        setTicket({ reference, local: true, saved, mailto });
        return;
      }
      const endpoint = IS_STATIC_EXPORT ? PARTNERSHIP_ENDPOINT : asset('/api/partnerships');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        report(
          res.status === 429
            ? t(
                'أُرسلت عدة طلبات. أعد المحاولة في وقت لاحق.',
                'Several requests have already been sent. Please try again later.',
              )
            : t('تحقق من اسم الجهة والبريد وتفاصيل المقترح.', 'Please check the organisation, email and proposal.'),
        );
        return;
      }
      const data: unknown = await res.json().catch(() => null);
      const reference =
        data && typeof data === 'object' && 'reference' in data && typeof data.reference === 'string'
          ? data.reference.toUpperCase()
          : localReference('S');
      setTicket({ reference, local: false, saved: true });
    } catch {
      report(t('تعذّر إرسال الطلب، حاول مرة أخرى.', 'Could not send the request. Please try again.'));
    } finally {
      setBusy(false);
    }
  }
  const privacyNote = IS_STATIC_EXPORT
    ? PARTNERSHIP_ENDPOINT
      ? t(
          'سيُرسل المقترح إلى نقطة الاستقبال الخارجية المهيأة للمشروع. لا تستخدم النموذج لبيانات حساسة.',
          'The proposal is sent to the external endpoint configured for this static edition. Do not include sensitive data.',
        )
      : t(
          'في النسخة الثابتة تُحفظ المسودة في متصفحك فقط، ولا ترسل إلى خادم. البيانات الشخصية تبقى على جهازك.',
          'In this static edition the draft is saved only in your browser and is not sent to a server. Personal details stay on your device.',
        )
    : t(
        'تُحفظ البيانات لدى مشروع البوابة لدراسة الطلب والتواصل بشأنه فقط.',
        'Details are stored by the portal project only for considering and following up on the proposal.',
      );
  return (
    <section className="partner-block info-block" id="partnership">
      <div>
        <Eyebrow>{t('دعوة للتعاون', 'An invitation to collaborate')}</Eyebrow>
        <h2>{t('فرص الشراكة', 'Partnerships')}</h2>
        <p>
          {t(
            'ندعو الجهات التاريخية والثقافية والتعليمية والبحثية والإعلامية والتقنية للمشاركة في حفظ المصادر وإتاحتها ومراجعتها، وتطوير خبرات التعلّم.',
            'We invite archives, cultural institutions, educators, researchers, media and technology teams to help preserve, review and share resources and develop learning experiences.',
          )}
        </p>
        <p className="subtle">
          {t(
            'الجهات التالية مرشحة للتعاون بحسب مقترح المشروع. لا تعني الإشارة إليها اعتماداً أو شراكة قائمة.',
            'The following organisations are proposed for consideration. Listing them does not imply endorsement or an existing partnership.',
          )}
        </p>
        <details>
          <summary>
            {t('الجهات المرشحة حسب الأولوية', 'Proposed organisations in order of priority')}{' '}
            <ChevronDown size={18} />
          </summary>
          <ol>
            {candidates.map((c) => (
              <li key={c[1]}>{txt(c)}</li>
            ))}
          </ol>
        </details>
        <details>
          <summary>
            {t('معايير الترشيح', 'Selection criteria')} <ChevronDown size={18} />
          </summary>
          <p>
            {t(
              'الصلة بسيرة الملك، وملكية الأرشيف، والاختصاص بالتراث، وأهلية الاعتماد العلمي، وخبرة المنصات الوطنية، والقدرة على توفير المحتوى واستدامة التشغيل، والمواءمة مع رؤية 2030، وإمكان تحويل المشروع إلى منصة وطنية رسمية.',
              'A connection to the King’s life, stewardship of collections, heritage remit, authority to review material, experience with national platforms, ability to sustain content and operations, alignment with Vision 2030 and capacity to develop an official national service.',
            )}
          </p>
        </details>
        <details>
          <summary>
            {t('فرص أكاديمية وتقنية وداعمة', 'Academic, technical and funding opportunities')}{' '}
            <ChevronDown size={18} />
          </summary>
          <p>
            {t(
              'من الجهات الممكنة جامعات الملك سعود والإمام محمد بن سعود والملك عبدالعزيز وأم القرى، وهيئة الحكومة الرقمية وبرنامج تنمية القدرات البشرية، والأوقاف ومؤسسات الدعم وشركات المسؤولية الاجتماعية مثل أرامكو وسابك وSTC ومصرفي الراجحي والإنماء.',
              'Other possibilities include King Saud, Imam Mohammad ibn Saud, King Abdulaziz and Umm Al-Qura universities, the Digital Government Authority and Human Capability Development Program, endowments, and social responsibility programmes at Aramco, SABIC, STC, Al Rajhi and Alinma.',
            )}
          </p>
        </details>
      </div>
      {ticket ? (
        <div className="ticket" role="status">
          <CircleCheck size={40} />
          <h3>
            {ticket.local
              ? ticket.saved
                ? t('حُفظت مسودة المقترح على هذا الجهاز', 'Draft saved on this device')
                : t('أُعدّت نسخة المقترح للإرسال', 'Proposal prepared for email')
              : t('سُجّل طلب الشراكة', 'Proposal recorded')}
          </h3>
          {ticket.local ? (
            <p>
              {ticket.saved
                ? t(
                    'هذه النسخة الثابتة لا ترسل الطلبات إلى خادم. حُفظت المسودة في متصفحك فقط.',
                    'This static edition does not send proposals to a server. The draft is kept only in your browser.',
                  )
                : t(
                    'تعذّر الحفظ المحلي، لكن يمكنك إرسال تفاصيل المقترح من تطبيق البريد.',
                    'Local saving was unavailable, but you can still send the proposal from your email app.',
                  )}
            </p>
          ) : IS_STATIC_EXPORT ? (
            <p>
              {t(
                'أُرسل المقترح إلى نقطة الاستقبال المهيأة للمشروع.',
                'The proposal was sent to the endpoint configured for this edition.',
              )}
            </p>
          ) : null}
          <p>
            {ticket.local ? t('المرجع المحلي', 'Local reference') : t('رقم الطلب', 'Reference')}:{' '}
            <b dir="ltr">{ticket.reference}</b>
          </p>
          {ticket.mailto && (
            <a className="btn btn-green" href={ticket.mailto}>
              {t('إرسال نسخة عبر البريد', 'Send a copy by email')}
              <ExternalLink size={17} />
            </a>
          )}
          <button className="btn btn-line" onClick={() => setTicket(null)}>
            {t('إضافة مقترح آخر', 'Another proposal')}
          </button>
        </div>
      ) : (
        <form className="partner-form" onSubmit={submit}>
          <h3>
            <UsersRound />
            {t('تقديم مقترح شراكة', 'Propose a partnership')}
          </h3>
          <label>
            {t('اسم الجهة', 'Organisation')}
            <input name="organization" autoComplete="organization" required minLength={2} maxLength={120} />
          </label>
          <label>
            {t('البريد الإلكتروني للتواصل', 'Contact email')}
            <input type="email" name="email" dir="ltr" autoComplete="email" required maxLength={240} />
          </label>
          <label>
            {t('مجال الشراكة', 'Area of collaboration')}
            <select name="interest">
              {Object.entries(interests).map(([key, text]) => (
                <option value={key} key={key}>
                  {txt(text)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t('تفاصيل المقترح', 'Proposal')}
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={4}
              placeholder={t(
                'اكتب نبذة عن مساهمة الجهة المقترحة…',
                'Describe how your organisation could contribute…',
              )}
            />
          </label>
          <small>{privacyNote}</small>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-green" disabled={busy}>
            {t('إرسال المقترح', 'Submit proposal')}
            {busy ? <LoaderCircle className="spinner" /> : <Arrow />}
          </button>
        </form>
      )}
    </section>
  );
}
export function About() {
  const { t, txt } = usePortal();
  return (
    <>
      <Masthead
        title={t('عن البوابة', 'About the portal')}
        art="palace"
        description={t(
          'التاريخ الذي صنع المملكة… في تجربة رقمية تليق بالأجيال الجديدة.',
          'The history that shaped the Kingdom, retold for new generations.',
        )}
        action={
          <a className="btn btn-gold" href="#partnership">
            {t('فرص الشراكة', 'Partnerships')}
            <Arrow />
          </a>
        }
      />
      <div className="wrap body-section about-page">
        <section className="about-intro">
          <div>
            <Eyebrow>{t('الرؤية والرسالة', 'Vision and mission')}</Eyebrow>
            <h2>{t('بوابة الملك المؤسس', 'The Founding King Portal')}</h2>
            <p>
              {t(
                'تتوزع سيرة الملك عبدالعزيز بين الكتب والوثائق والصور والشهادات. كيف يمكن أن نقرأها قصة واحدة؟ تجمع البوابة خيوطها في تجربة تتيح للزائر الانتقال من التاريخ إلى المكان، ومن الشخصية إلى الوثيقة، ومن السؤال إلى المرجع.',
                'Books, documents, photographs and testimonies each hold part of the King’s story. The portal brings them into a single journey, connecting a date to a place, a person to a document and a question to its source.',
              )}
            </p>
            <p>
              {t(
                'نطمح إلى بناء مرجع وطني تفاعلي لسيرة الملك وتاريخ تأسيس المملكة، يحفظ الذاكرة التاريخية للأجيال ويخدم التعليم والبحث. هذه نسخة معرفية مستقلة، وليست منصة حكومية معتمدة.',
                'Our ambition is to build a national interactive reference for the life of King Abdulaziz and the founding of Saudi Arabia, preserving memory and supporting education and research. This is an independent project, not an official government service.',
              )}
            </p>
            <strong>{t('فكرة وتطوير: علي يوسف', 'Concept and development: Ali Youssef')}</strong>
          </div>
          <Image
            unoptimized
            width={1080}
            height={675}
            src={image('palace')}
            alt={t('تصوّر مولّد للعمارة النجدية', 'AI illustration of Najdi architecture')}
          />
        </section>
        <section className="info-block">
          <SectionTitle>{t('أهداف البوابة', 'Our goals')}</SectionTitle>
          <div className="goal-grid">
            {goals.map((g) => (
              <article key={g.title[1]}>
                <g.icon size={28} />
                <h3>{txt(g.title)}</h3>
                <p>{txt(g.text)}</p>
              </article>
            ))}
          </div>
          <div className="vision">
            <Flower2 size={34} />
            <div>
              <h3>{t('المواءمة مع رؤية السعودية 2030', 'Alignment with Saudi Vision 2030')}</h3>
              <p>
                {t(
                  'يخدم المشروع مستهدفات تعزيز الهوية الوطنية وتنمية القدرات البشرية وإثراء المحتوى العربي، ويتيح فرصاً للابتكار الثقافي والسياحة المعرفية من خلال الرقمنة وربط المواقع بتاريخها.',
                  'Digitisation and location-based discovery support the goals of strengthening national identity, developing skills, enriching Arabic content, cultural innovation and heritage tourism.',
                )}
              </p>
            </div>
          </div>
        </section>
        <section className="info-block split-info">
          <div>
            <Eyebrow>{t('النسخة الأولى', 'First edition')}</Eyebrow>
            <h2>{t('المتاح والمستهدف', 'Collection and targets')}</h2>
            <p>
              {t(
                'الأرقام المستهدفة للتخطيط وليست نتائج منجزة. تُحسب الأعداد المتاحة من فهرس البوابة الحالي باللغتين العربية والإنجليزية، ولا تعني اعتماد المحتوى علمياً.',
                'Targets are planning estimates, not reported achievements. Available counts reflect this bilingual catalogue, not formal scholarly certification.',
              )}
            </p>
          </div>
          <table>
            <thead>
              <tr>
                <th>{t('المكوّن', 'Section')}</th>
                <th>{t('المتاح', 'Available')}</th>
                <th>{t('المستهدف', 'Target')}</th>
              </tr>
            </thead>
            <tbody>
              {targets.map((row) => (
                <tr key={row.href}>
                  <td>
                    <Link href={row.href}>
                      {txt(row.label)}
                      <ArrowUpLeft size={14} className="point-forward" />
                    </Link>
                  </td>
                  <td>{row.current}</td>
                  <td dir="ltr">{row.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="info-block split-info" id="governance">
          <div>
            <Eyebrow>{t('المنهجية المقترحة', 'Proposed methodology')}</Eyebrow>
            <h2>{t('الموثوقية والحوكمة العلمية', 'Editorial standards')}</h2>
            <p>
              {t(
                'تُفصل المقتطفات الأصلية عن الشرح والترجمة، وتُعرض إحالات المصدر وحالة كل مادة وحقوقها. تبقى الصياغات والتحويلات الزمنية والتفريغات قيد المراجعة المتخصصة، ولا يحلّ المساعد محل المصدر.',
                'Original excerpts are separated from interpretations and translations. Records show provenance, status and rights. Descriptions, date conversions and transcriptions await specialist review. The guide does not replace primary sources.',
              )}
            </p>
            <Link href="/sources" className="text-link">
              {t('المصادر والحقوق', 'Sources and rights')}
              <Arrow />
            </Link>
          </div>
          <ol className="process-steps">
            {processSteps.map((s, i) => (
              <li key={s[1]}>
                <span>0{i + 1}</span>
                {txt(s)}
              </li>
            ))}
          </ol>
        </section>
        <Partnership />
      </div>
    </>
  );
}
export function SourceGuide() {
  const { t, txt } = usePortal();
  const guidelines = [
    {
      icon: BadgeCheck,
      label: b('التحقق العلمي', 'Verification'),
      text: b(
        'المواد موصوفة استناداً إلى المصادر المحال إليها، ولم تحظَ بعد باعتماد علمي مستقل. عند اختلاف التواريخ تُعرض السنة أو الفترة ويُرجع إلى الأصل. بيانات المواقع تقريبية.',
        'Materials are described using the references provided. Independent review is pending. Where dates differ, a year or period is used; consult the primary record. Locations are approximate.',
      ),
    },
    {
      icon: ScanText,
      label: b('التفريغ والترجمة', 'Transcription and translation'),
      text: b(
        'النصوص المنقولة مقتطفات، وقد حُدّثت علامات الترقيم لتيسير قراءتها. النص الإنجليزي ترجمة إرشادية. أُعدّ الشرح والترجمة بمساعدة الذكاء الاصطناعي ويجب الرجوع للمصدر عند الاقتباس.',
        'Transcriptions are excerpts with modernised punctuation. English text is an indicative translation. Descriptions and translations are AI-assisted; refer to the original when citing.',
      ),
    },
    {
      icon: ShieldCheck,
      label: b('الصور والحقوق', 'Images and rights'),
      text: b(
        'غلاف البوابة يدمج قصاصة من صورة الملك مع خلفية مولّدة آلياً وكتابة من خطاب أهل مكة. صور الأقسام والمناظر التوضيحية مولّدة وليست شواهد تاريخية. لكل مادة أرشيفية بطاقة تبين حقوقها. الخريطة من بيانات Natural Earth المتاحة للعموم.',
        'The cover combines a cropped archival portrait, handwriting from the Makkah letter and AI-generated scenery. Section covers and illustrative landscapes are generated, not historical evidence. Check individual archive credits for image rights. Map data: Natural Earth, public domain.',
      ),
    },
    {
      icon: Network,
      label: b('المساعد والخصوصية', 'The guide and privacy'),
      text: IS_STATIC_EXPORT
        ? b(
            'في النسخة الثابتة يبحث المساعد في فهرس البوابة داخل متصفحك، ولا يرسل السؤال إلى خدمة خارجية. تُحفظ المحفوظات والنتائج واللغة ومسودات الشراكة في هذا المتصفح فقط. لا تُدخل بيانات شخصية في أسئلة المساعد.',
            'In this static edition the guide searches the portal catalogue in your browser and does not send questions to an external service. Saved items, scores, language and partnership drafts stay in this browser only. Avoid entering personal data in guide questions.',
          )
        : b(
            'يختار المساعد مقتطفات من الفهرس. عند تفعيل التوليد الخارجي يُرسل السؤال مع المقتطفات إلى خدمة OpenAI وتوسم الإجابة. لا تدخل معلومات شخصية. تحفظ المحفوظات والنتائج بمعرّف عشوائي مرتبط بهذا المتصفح وتُحفظ اللغة في ملف تعريف ارتباط.',
            'The guide retrieves catalogue entries. If external generation is enabled, the question and excerpts are sent to OpenAI and the answer is labelled. Avoid sharing personal data. Saved items and scores are linked to this browser by a random identifier. A cookie stores your language choice.',
          ),
    },
  ];
  return (
    <>
      <Masthead
        art="books"
        title={t('المصادر والحقوق', 'Sources and rights')}
        description={t(
          'دليل استخدام المحتوى والعودة إلى المراجع الأصلية.',
          'How to use the material and consult original references.',
        )}
      />
      <div className="wrap body-section sources-page">
        <div className="goal-grid">
          {guidelines.map((g) => (
            <article key={g.label[1]}>
              <g.icon size={26} />
              <h3>{txt(g.label)}</h3>
              <p>{txt(g.text)}</p>
            </article>
          ))}
        </div>
        <section className="shelf">
          <h2>{t('مراجع السيرة والأحداث', 'Biographical and historical references')}</h2>
          <div className="reference-grid">
            {Object.values(sources).map((ref) => (
              <a key={ref.title[0]} href={txt(ref.links)} target="_blank" rel="noopener noreferrer">
                {txt(ref.title)}
                <ExternalLink size={17} />
              </a>
            ))}
          </div>
        </section>
        <section className="shelf">
          <h2>{t('مصادر مواد المكتبة', 'Library credits')}</h2>
          <div className="reference-grid">
            {archive.map((a) => (
              <Link href={'/library/' + a.id} key={a.id}>
                <span>
                  {txt(a.title)}
                  <small>{txt(a.source.title)}</small>
                </span>
                <Arrow size={17} />
              </Link>
            ))}
          </div>
        </section>
        <Link href="/about#governance" className="text-link">
          {t('منهجية التحرير', 'Editorial standards')}
          <Arrow />
        </Link>
      </div>
    </>
  );
}
export function Saved() {
  const { saved, ready, t, txt } = usePortal();
  const [kind, choose] = useState('all');
  const records = saved.map((s) => catalogByUrl.get(s)).filter((r): r is SearchEntry => !!r);
  const kinds = [...new Set(records.map((r) => r.kind))];
  const view = kinds.some((k) => k === kind) ? kind : 'all';
  return (
    <>
      <Masthead
        title={t('المحفوظات', 'Saved items')}
        art="books"
        description={t(
          'احتفظ بالأحداث والمواد التي ترغب في العودة إليها من هذا المتصفح.',
          'Return to events and materials you have saved on this browser.',
        )}
      />
      <div className="wrap body-section saved-page">
        {!ready ? (
          <LoaderCircle className="spinner" />
        ) : !records.length ? (
          <Empty icon={Bookmark} title={t('لا توجد محفوظات بعد', 'No saved items yet')}>
            <p>
              {t('استخدم علامة الحفظ في أي بطاقة لإضافتها هنا.', 'Use the bookmark on a record to keep it here.')}
            </p>
            <Link href="/library" className="btn btn-green">
              {t('تصفّح المكتبة', 'Explore library')}
              <Arrow />
            </Link>
          </Empty>
        ) : (
          <>
            <div className="filter-row">
              <FilterButton active={view === 'all'} action={() => choose('all')}>
                {t('الكل', 'All')} ({records.length})
              </FilterButton>
              {kinds.map((k) => (
                <FilterButton active={view === k} key={k} action={() => choose(k)}>
                  {txt(labels[k])}
                </FilterButton>
              ))}
            </div>
            <div className="saved-list">
              {records
                .filter((item) => view === 'all' || item.kind === view)
                .map((item) => (
                  <ResultsRow entry={item} key={item.href} saving />
                ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
