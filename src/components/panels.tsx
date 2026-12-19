'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, BookOpen, ExternalLink, LoaderCircle, RotateCcw, Search, Sparkles } from 'lucide-react';
import { b, type Language } from '@/data/atlas';
import { catalogByUrl, search } from '@/lib/catalog';
import { type Answer } from '@/lib/retrieval';
import { answerFromCatalog } from '@/lib/answer';
import { asset, IS_STATIC_EXPORT } from '@/lib/assets';
import { usePortal } from './provider';
import { Arrow, Empty, Overlay, ResultsRow, SearchBox } from './ui';

function Finder() {
  const { t, txt, open } = usePortal();
  const [query, setQuery] = useState('');
  const matches = useMemo(() => search(query), [query]);
  const popular = [
    b('استرداد الرياض', 'Recovery of Riyadh'),
    b('1932', '1932'),
    b('النفط', 'Oil'),
    b('المصمك', 'Masmak'),
    b('نورة', 'Nourah'),
  ];
  return (
    <Overlay
      icon={Search}
      title={t('البحث في البوابة', 'Search the portal')}
      onDismiss={() => open(null)}
      styleName="finder"
    >
      <div className="finder-inner">
        <SearchBox
          autoFocus
          value={query}
          onChange={setQuery}
          placeholder={t(
            'ابحث عن حدث، وثيقة، شخصية، مكان، أو سنة…',
            'Search events, documents, people, places or years…',
          )}
        />
        {!query.trim() ? (
          <>
            <h3>{t('جرّب البحث عن', 'Try searching for')}</h3>
            <div className="filter-row">
              {popular.map((q) => (
                <button className="filter-pill" key={q[1]} onClick={() => setQuery(txt(q))}>
                  {txt(q)}
                </button>
              ))}
            </div>
          </>
        ) : (
          <small className="result-count" role="status">
            {t('عدد النتائج: ', 'Results: ')}
            {matches.length}
          </small>
        )}
      </div>
      <div className="finder-results">
        {!query.trim() ? (
          ['/journey/origins', '/event/masmak', '/library/decree'].map((s) => (
            <ResultsRow key={s} entry={catalogByUrl.get(s)!} />
          ))
        ) : matches.length ? (
          matches.map((r) => <ResultsRow key={r.href} entry={r} />)
        ) : (
          <Empty />
        )}
      </div>
    </Overlay>
  );
}

type Turn = { q: string; lang: Language; answer?: Answer; error?: boolean };
const suggestions = [
  b('متى استرد الملك عبدالعزيز الرياض؟', 'When did King Abdulaziz recover Riyadh?'),
  b('ما قصة توحيد المملكة؟', 'When was the Kingdom unified?'),
  b('متى اكتُشف النفط في المملكة؟', 'When was oil discovered?'),
];
function Guide() {
  const { t, txt, open, lang } = usePortal();
  const [history, setHistory] = useState<Turn[]>([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const panel = log.current;
    const turn = panel?.lastElementChild;
    if (panel && turn && history.length) {
      // Long reference lists should not push the start of the answer out of view.
      panel.scrollTop += turn.getBoundingClientRect().top - panel.getBoundingClientRect().top - 16;
    }
  }, [history, busy]);
  async function ask(value: string) {
    const q = value.trim();
    if (!q || busy) return;
    setQuestion('');
    setBusy(true);
    setHistory((h) => [...h, { q, lang }]);
    try {
      let answer: Answer;
      if (IS_STATIC_EXPORT) {
        // The static edition answers from the same local catalogue used by search.
        answer = answerFromCatalog(q, lang === 'en' ? 1 : 0);
      } else {
        const res = await fetch(asset('/api/assistant'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lang, question: q }),
        });
        if (!res.ok) throw new Error();
        answer = await res.json();
      }
      setHistory((h) => [...h.slice(0, -1), { q, answer, lang }]);
    } catch {
      setHistory((h) => [...h.slice(0, -1), { q, error: true, lang }]);
    } finally {
      setBusy(false);
      input.current?.focus({ preventScroll: true });
    }
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    void ask(question);
  }
  return (
    <Overlay
      icon={Sparkles}
      title={t('المساعد المعرفي', 'Knowledge guide')}
      onDismiss={() => open(null)}
      styleName="guide-panel"
    >
      <div className="guide-log" ref={log} role="log" aria-live="polite">
        {history.length === 0 && (
          <div className="guide-intro">
            <span>
              <Sparkles size={31} strokeWidth={1.45} />
            </span>
            <h3>{t('ما الذي تودّ معرفته؟', 'What would you like to know?')}</h3>
            <p>
              {t(
                'اسأل عن سيرة الملك عبدالعزيز وتاريخ المملكة، وسأبحث في مواد البوابة عن إجابة ومصدرها.',
                'Ask about King Abdulaziz or the history of the Kingdom. I’ll look for an answer and its sources in the portal.',
              )}
            </p>
            <div>
              {suggestions.map((q) => (
                <button key={q[1]} onClick={() => ask(txt(q))}>
                  {txt(q)}
                  <Arrow size={17} />
                </button>
              ))}
            </div>
          </div>
        )}
        {history.map(({ q, answer, error, lang: original }, i) => (
          <div key={i} className="conversation">
            <div className="question-bubble" dir="auto">
              {q}
            </div>
            <div className="response">
              <Sparkles size={20} />
              <div>
                {error ? (
                  <>
                    <p>{t('تعذّر إكمال البحث.', 'Unable to complete the search.')}</p>
                    <button className="text-link" onClick={() => ask(q)}>
                      {t('أعد المحاولة', 'Try again')}
                      <RotateCcw size={15} />
                    </button>
                  </>
                ) : answer ? (
                  <>
                    {answer.mode === 'empty' ? (
                      <p>
                        {t(
                          'لم أجد في فهرس البوابة ما يكفي للإجابة بدقة. جرّب ذكر اسم مكان أو حدث أو سنة، مثل «استرداد الرياض».',
                          'There is not enough evidence in the portal to answer that. Try naming an event, place or year, such as “the recovery of Riyadh”.',
                        )}
                      </p>
                    ) : (
                      <>
                        <small>
                          {answer.mode === 'generated'
                            ? t('إجابة مولّدة بالذكاء الاصطناعي', 'AI-generated answer')
                            : t('مقتطف مسترجع آليًا من الفهرس', 'Automatically retrieved from the catalogue')}
                        </small>
                        <p lang={original} dir={original === 'ar' ? 'rtl' : 'ltr'}>
                          {answer.text}
                        </p>
                        {answer.related.map((href) => {
                          const entry = catalogByUrl.get(href);
                          if (!entry) return null;
                          return (
                            <div key={href} className="evidence">
                              <Link href={href} onClick={() => open(null)}>
                                <BookOpen size={16} />
                                {txt(entry.title)} <Arrow size={16} />
                              </Link>
                              {entry.references.map((ref) => (
                                <a
                                  key={ref.title[1]}
                                  href={txt(ref.links)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {txt(ref.title)} <ExternalLink size={13} />
                                </a>
                              ))}
                            </div>
                          );
                        })}
                      </>
                    )}
                  </>
                ) : (
                  <span className="pending-answer">
                    <LoaderCircle size={19} className="spinner" />
                    {t('أبحث في المصادر…', 'Searching sources…')}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="guide-form">
        <div>
          <input
            ref={input}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            maxLength={450}
            autoComplete="off"
            placeholder={t('اكتب سؤالك هنا…', 'Type your question…')}
            aria-label={t('السؤال', 'Question')}
          />
          <button type="submit" disabled={busy || !question.trim()} aria-label={t('إرسال السؤال', 'Send question')}>
            <ArrowUp />
          </button>
        </div>
        <small>
          {t('المساعد لا يغني عن مراجعة المصدر.', 'Always check the original source.')}
          {history.length > 0 && (
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setHistory([]);
                setQuestion('');
              }}
            >
              {t('محادثة جديدة', 'New conversation')}
              <RotateCcw size={13} />
            </button>
          )}
        </small>
      </form>
    </Overlay>
  );
}
export default function Panels() {
  const { layer } = usePortal();
  return layer === 'search' ? <Finder /> : layer === 'assistant' ? <Guide /> : null;
}
