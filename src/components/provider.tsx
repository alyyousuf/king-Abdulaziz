'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { BookmarkCheck, Info } from 'lucide-react';
import type { Bilingual, Language } from '@/data/atlas';
import { loadPortalProfile, savePortalBookmark, saveQuizResult } from '@/lib/profileStore';

type Panel = 'search' | 'assistant' | 'menu' | null;
interface Portal {
  lang: Language;
  ar: boolean;
  txt: (text: Bilingual) => string;
  t: (ar: string, en: string) => string;
  switchLanguage: () => void;
  layer: Panel;
  open: (layer: Panel) => void;
  saved: string[];
  ready: boolean;
  pending: string[];
  toggleSave: (href: string) => void;
  progress: Record<string, number>;
  finish: (id: string, answers: number[]) => void;
  notify: (text: string, success?: boolean) => void;
}
const Context = createContext<Portal | null>(null);
export function usePortal() {
  const state = useContext(Context);
  if (!state) throw new Error('Missing portal context');
  return state;
}

// Language lives in the browser so both the static export and the server
// preview behave the same way. A tiny head script applies direction pre-paint.
const LANG_KEY = 'founder-lang';
const LANG_EVENT = 'founder-language-change';
let memoryLanguage: Language | null = null;

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return 'ar';
  try {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored === 'en' || stored === 'ar') return stored;
  } catch {
    // Storage can be blocked in private browsing; the cookie and memory remain.
  }
  const entry = document.cookie.split('; ').find((row) => row.startsWith(`${LANG_KEY}=`));
  const cookie = entry?.split('=')[1];
  if (cookie === 'en' || cookie === 'ar') return cookie;
  return memoryLanguage ?? 'ar';
}
function subscribeLanguage(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === LANG_KEY) onChange();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(LANG_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(LANG_EVENT, onChange);
  };
}
function storeLanguage(next: Language) {
  memoryLanguage = next;
  try {
    window.localStorage.setItem(LANG_KEY, next);
  } catch {
    // The in-memory value and cookie still keep the current selection.
  }
  document.cookie = `${LANG_KEY}=${next}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  window.dispatchEvent(new Event(LANG_EVENT));
}

export default function PortalProvider({ initial, children }: { initial: Language; children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLanguage, readStoredLanguage, () => initial);
  const [layer, open] = useState<Panel>(null);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [pending, setPending] = useState<string[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [status, setStatus] = useState<{ text: string; success: boolean } | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const ar = lang === 'ar';
  const t = (a: string, e: string) => (ar ? a : e);
  const txt = (value: Bilingual) => value[ar ? 0 : 1];
  function notify(text: string, success = false) {
    clearTimeout(timeout.current);
    setStatus({ text, success });
    timeout.current = setTimeout(() => setStatus(null), 3200);
  }
  function switchLanguage() {
    storeLanguage(ar ? 'en' : 'ar');
    open(null);
  }
  useEffect(() => {
    const closeOnBack = () => open(null);
    window.addEventListener('popstate', closeOnBack);
    return () => window.removeEventListener('popstate', closeOnBack);
  }, []);
  useEffect(() => {
    let active = true;
    loadPortalProfile()
      .then((data) => {
        if (!active) return;
        setSaved(data.saved);
        setProgress(data.progress);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
      clearTimeout(timeout.current);
    };
  }, []);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !(e.target as HTMLElement).closest('input,textarea,[contenteditable=true]') &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault();
        open('search');
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);
  async function toggleSave(href: string) {
    if (!ready || pending.includes(href)) return;
    setPending((prev) => [...prev, href]);
    const adding = !saved.includes(href);
    try {
      await savePortalBookmark(href, adding);
      setSaved((prev) => (adding ? [href, ...prev] : prev.filter((x) => x !== href)));
      notify(
        adding
          ? t('أُضيف إلى المحفوظات', 'Added to your saved list')
          : t('أُزيل من المحفوظات', 'Removed from your saved list'),
        true,
      );
    } catch {
      notify(t('تعذّر الحفظ، حاول مرة أخرى.', 'Could not save. Please try again.'));
    } finally {
      setPending((prev) => prev.filter((x) => x !== href));
    }
  }
  async function finish(id: string, answers: number[]) {
    try {
      const result = await saveQuizResult(id, answers);
      setProgress((prev) => ({ ...prev, [id]: result.best }));
      notify(t('حُفظت نتيجتك في المختبر', 'Result saved in the learning lab'), true);
    } catch {
      notify(t('لم تُحفظ النتيجة. تأكد من اتصالك.', 'The result was not saved. Check your connection.'));
    }
  }
  return (
    <Context.Provider
      value={{
        ar,
        t,
        txt,
        lang,
        switchLanguage,
        layer,
        open,
        saved,
        toggleSave,
        pending,
        ready,
        progress,
        finish,
        notify,
      }}
    >
      {children}
      {status && (
        <div className="notice" role="status">
          {status.success ? <BookmarkCheck /> : <Info />}
          {status.text}
        </div>
      )}
    </Context.Provider>
  );
}
