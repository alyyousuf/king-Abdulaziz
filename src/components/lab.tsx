'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Check,
  CheckCircle2,
  CircleX,
  ClipboardList,
  GraduationCap,
  Lightbulb,
  Printer,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { units, type Unit } from '@/data/learning';
import { eventById } from '@/data/history';
import { usePortal } from './provider';
import { Arrow, Eyebrow, Masthead, Save } from './ui';
import { EventJump } from './cards';

export function Lab() {
  const { t, txt, progress } = usePortal();
  const completed = Object.keys(progress).length;
  return (
    <>
      <Masthead
        art="learning"
        title={t('المختبر التعليمي', 'Learning lab')}
        description={t(
          'أنشطة استكشافية للطلاب، اختبارات قصيرة، وأوراق عمل يمكن للمعلم طباعتها.',
          'Explore activities, short quizzes and worksheets for teachers and students.',
        )}
      />
      <div className="body-section wrap lab-page">
        <div className="lab-summary">
          <h2>{t('الوحدات التعليمية', 'Learning units')}</h2>
          <div>
            <GraduationCap />
            <span>
              {t('أنجزت', 'Completed')} {completed} {t('من', 'of')} {units.length}
            </span>
            <progress max={units.length} value={completed} />
          </div>
        </div>
        <div className="unit-grid">
          {units.map((u, i) => (
            <Link key={u.id} href={'/lab/' + u.id} className="unit-card">
              <div className="unit-meta">
                <span>{String(i + 1).padStart(2, '0')}</span>
                {progress[u.id] !== undefined ? (
                  <strong>
                    <BadgeCheck size={19} />
                    {t('أفضل نتيجة', 'Best')} {progress[u.id]}/{u.questions.length}
                  </strong>
                ) : (
                  <small>
                    <ClipboardList size={17} />
                    {t('٣ أسئلة ونشاط', '3 questions & activity')}
                  </small>
                )}
              </div>
              <h3>{txt(u.title)}</h3>
              <p>{txt(u.goal)}</p>
              <span className="text-link">
                {progress[u.id] !== undefined ? t('مراجعة الوحدة', 'Review unit') : t('ابدأ الوحدة', 'Start unit')}
                <Arrow size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
function Worksheet({ unit }: { unit: Unit }) {
  const { t, txt } = usePortal();
  return (
    <div className="worksheet">
      <header>
        <p>{t('بوابة الملك المؤسس · المختبر التعليمي', 'Founding King Portal · Learning lab')}</p>
        <h1>{txt(unit.title)}</h1>
      </header>
      <p>
        {t('الاسم', 'Name')}: ............................................. &nbsp;&nbsp;{t('التاريخ', 'Date')}:
        ......................
      </p>
      <h2>{t('الهدف', 'Objective')}</h2>
      <p>{txt(unit.goal)}</p>
      <h2>{t('نشاط استكشافي', 'Explore')}</h2>
      <p>{txt(unit.activity)}</p>
      <div className="answer-lines" />
      <h2>{t('اختر الإجابة الصحيحة', 'Choose the correct answer')}</h2>
      {unit.questions.map((q, i) => (
        <div className="paper-q" key={i}>
          <b>
            {i + 1}. {txt(q.prompt)}
          </b>
          <div>
            {q.choices.map((a) => (
              <span key={a[1]}>○ {txt(a)}</span>
            ))}
          </div>
        </div>
      ))}
      <h2>{t('ارجع إلى هذه المحطات في الخط الزمني', 'Timeline references')}</h2>
      <p>{unit.questions.map((q) => txt(eventById[q.event]!.title)).join(t('، ', ', '))}</p>
    </div>
  );
}
export function Lesson({ id }: { id: string }) {
  const { t, txt, finish, progress } = usePortal();
  const position = units.findIndex((u) => u.id === id);
  const unit = units[position];
  const [phase, stage] = useState<'ready' | 'quiz' | 'score'>('ready');
  const [answers, change] = useState<number[]>([]);
  const [step, jump] = useState(0);
  const q = unit.questions[step];
  const picked = answers[step];
  const done = picked !== undefined;
  const isCorrect = picked === q.correct;
  const score = answers.filter((answer, i) => unit.questions[i].correct === answer).length;
  const start = useRef<HTMLDivElement>(null);
  function showQuestion() {
    if (start.current && start.current.getBoundingClientRect().top < 0)
      start.current.scrollIntoView({ block: 'start' });
  }
  function advance() {
    showQuestion();
    if (step === unit.questions.length - 1) {
      stage('score');
      finish(id, answers);
    } else jump(step + 1);
  }
  function begin() {
    showQuestion();
    change([]);
    jump(0);
    stage('quiz');
  }
  const next = units[position + 1];
  return (
    <>
      <div className="lesson-view">
        <Masthead
          title={txt(unit.title)}
          parent={['/lab', t('المختبر التعليمي', 'Learning lab')]}
          art="learning"
          action={<Save href={'/lab/' + id} />}
        />
        <div ref={start} className="wrap body-section lesson-wrap">
          {phase === 'ready' ? (
            <div className="lesson-grid">
              <div className="lesson-plan">
                <Eyebrow>
                  {t('الوحدة', 'Unit')} {position + 1}
                </Eyebrow>
                <h2>{t('هدف التعلّم', 'Learning objective')}</h2>
                <p>{txt(unit.goal)}</p>
                <div className="activity">
                  <h3>
                    <Lightbulb />
                    {t('مهمة استكشافية', 'An exploration task')}
                  </h3>
                  <p>{txt(unit.activity)}</p>
                </div>
                <div className="inline-actions">
                  <button className="btn btn-green" onClick={begin}>
                    {t('ابدأ الاختبار', 'Start quiz')}
                    <Arrow />
                  </button>
                  <button className="btn btn-line" onClick={() => window.print()}>
                    <Printer size={18} />
                    {t('طباعة ورقة العمل', 'Print worksheet')}
                  </button>
                </div>
                {progress[id] !== undefined && (
                  <span className="status-line">
                    <BadgeCheck size={19} />
                    {t('أفضل نتيجة لك: ', 'Your best result: ')}
                    {progress[id]}/{unit.questions.length}
                  </span>
                )}
              </div>
              <div className="lesson-reading">
                <h3>
                  <BookOpen />
                  {t('اقرأ قبل أن تبدأ', 'Read before starting')}
                </h3>
                {unit.questions.map((question) => (
                  <EventJump key={question.event} event={eventById[question.event]!} />
                ))}
              </div>
            </div>
          ) : phase === 'quiz' ? (
            <section className="quiz" aria-live="polite">
              <div className="quiz-title">
                <span>
                  {t('السؤال', 'Question')} {step + 1} {t('من', 'of')} {unit.questions.length}
                </span>
                <progress max={unit.questions.length} value={step + 1} />
              </div>
              <h2>{txt(q.prompt)}</h2>
              <div className="answers">
                {q.choices.map((answer, i) => (
                  <button
                    type="button"
                    key={step + '-' + i}
                    aria-pressed={picked === i}
                    className={done ? (q.correct === i ? 'right' : picked === i ? 'wrong' : '') : ''}
                    disabled={done}
                    onClick={() => change([...answers, i])}
                  >
                    <span>{i + 1}</span>
                    {txt(answer)}
                    {done && q.correct === i ? <CheckCircle2 /> : picked === i ? <CircleX /> : null}
                  </button>
                ))}
              </div>
              {done && (
                <aside className="feedback">
                  <b>
                    {isCorrect
                      ? t('إجابة صحيحة!', 'Correct!')
                      : t('الإجابة الصحيحة: ', 'The correct answer: ') + txt(q.choices[q.correct])}
                  </b>
                  <p>
                    {txt(eventById[q.event]!.text)} {txt(eventById[q.event]!.effect)}
                  </p>
                  <Link target="_blank" href={'/event/' + q.event}>
                    {t('الحدث ومراجعه', 'Event and sources')} <Arrow size={16} />
                  </Link>
                </aside>
              )}
              <div className="quiz-actions">
                <button className="soft-button" onClick={() => stage('ready')}>
                  {t('العودة للدرس', 'Back to lesson')}
                </button>
                <button className="btn btn-green" onClick={advance} disabled={!done}>
                  {step === unit.questions.length - 1
                    ? t('عرض النتيجة', 'See result')
                    : t('السؤال التالي', 'Next question')}
                  <ArrowLeft className="point-forward" size={18} />
                </button>
              </div>
            </section>
          ) : (
            <section className="conclusion">
              <Trophy size={44} />
              <h2>
                {score === unit.questions.length
                  ? t('أحسنت، جميع إجاباتك صحيحة!', 'Excellent, all correct!')
                  : t('أكملت الاختبار', 'Quiz complete')}
              </h2>
              <strong className="final-score" dir="ltr">
                {score} / {unit.questions.length}
              </strong>
              <div className="answer-review">
                {unit.questions.map((question, i) => (
                  <Link href={'/event/' + question.event} key={i}>
                    {answers[i] === question.correct ? <Check /> : <CircleX />}
                    <span>
                      {txt(question.prompt)} <b>{txt(question.choices[question.correct])}</b>
                    </span>
                    <Arrow size={17} />
                  </Link>
                ))}
              </div>
              <div className="inline-actions">
                <Link href={next ? `/lab/${next.id}` : '/lab'} className="btn btn-green">
                  {next ? t('الوحدة التالية', 'Next unit') : t('جميع الوحدات', 'All units')}
                  <Arrow />
                </Link>
                <button className="btn btn-line" onClick={begin}>
                  <RotateCcw size={17} />
                  {t('حاول مرة أخرى', 'Try again')}
                </button>
              </div>
              <Link className="text-link" href="/lab">
                {t('العودة للمختبر', 'Back to the lab')}
              </Link>
            </section>
          )}
        </div>
      </div>
      <Worksheet unit={unit} />
    </>
  );
}
