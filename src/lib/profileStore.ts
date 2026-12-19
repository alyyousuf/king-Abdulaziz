import { units } from '@/data/learning';
import { asset, IS_STATIC_EXPORT } from '@/lib/assets';

export type PortalProfile = { saved: string[]; progress: Record<string, number> };

// A static build cannot reach the profile API or PostgreSQL. Keep the same
// bookmark and best-score behaviour in this browser instead.
const STORAGE_KEY = 'founder-portal-profile-v1';

function emptyProfile(): PortalProfile {
  return { saved: [], progress: {} };
}

function readLocalProfile(): PortalProfile {
  if (typeof window === 'undefined') return emptyProfile();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProfile();
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== 'object') return emptyProfile();
    const data = value as { saved?: unknown; progress?: unknown };
    const saved = Array.isArray(data.saved)
      ? data.saved.filter((href): href is string => typeof href === 'string' && href.startsWith('/'))
      : [];
    const progress: Record<string, number> = {};
    if (data.progress && typeof data.progress === 'object') {
      for (const unit of units) {
        const score = (data.progress as Record<string, unknown>)[unit.id];
        if (typeof score === 'number' && Number.isInteger(score) && score >= 0 && score <= unit.questions.length)
          progress[unit.id] = score;
      }
    }
    return { saved: [...new Set(saved)], progress };
  } catch {
    return emptyProfile();
  }
}

function writeLocalProfile(profile: PortalProfile): void {
  if (typeof window === 'undefined') throw new Error('Browser storage is unavailable');
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

async function profileRequest(payload?: unknown): Promise<PortalProfile | { best: number }> {
  const response = await fetch(asset('/api/profile'), {
    method: payload ? 'POST' : 'GET',
    cache: 'no-store',
    headers: payload ? { 'Content-Type': 'application/json' } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  });
  if (!response.ok) throw new Error('Profile request failed');
  return response.json();
}

export async function loadPortalProfile(): Promise<PortalProfile> {
  if (IS_STATIC_EXPORT) return readLocalProfile();
  return (await profileRequest()) as PortalProfile;
}

export async function savePortalBookmark(href: string, saved: boolean): Promise<void> {
  if (IS_STATIC_EXPORT) {
    const profile = readLocalProfile();
    writeLocalProfile({
      ...profile,
      saved: saved
        ? [href, ...profile.saved.filter((item) => item !== href)]
        : profile.saved.filter((item) => item !== href),
    });
    return;
  }
  await profileRequest({ action: 'bookmark', href, saved });
}

export async function saveQuizResult(id: string, answers: number[]): Promise<{ best: number }> {
  if (IS_STATIC_EXPORT) {
    const unit = units.find((item) => item.id === id);
    if (
      !unit ||
      answers.length !== unit.questions.length ||
      !answers.every(
        (answer, i) => Number.isInteger(answer) && answer >= 0 && answer < unit.questions[i].choices.length,
      )
    )
      throw new Error('Invalid quiz answers');
    const score = unit.questions.reduce((total, question, i) => total + Number(question.correct === answers[i]), 0);
    const profile = readLocalProfile();
    const best = Math.max(profile.progress[id] ?? 0, score);
    writeLocalProfile({ ...profile, progress: { ...profile.progress, [id]: best } });
    return { best };
  }
  return (await profileRequest({ action: 'quiz', id, answers })) as { best: number };
}
