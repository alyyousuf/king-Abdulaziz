import { NextRequest, NextResponse } from 'next/server';
import { and, desc, eq, sql } from 'drizzle-orm';
import { db } from '@/db';
import { bookmarks, scores } from '@/db/schema';
import { units } from '@/data/learning';
import { catalogByUrl } from '@/lib/catalog';

const cookie = 'founder-visitor';
function getVisitor(req: NextRequest) {
  const key = req.cookies.get(cookie)?.value;
  return key && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key) ? key : null;
}
function send(req: NextRequest, id: string, payload: unknown) {
  const res = NextResponse.json(payload, { headers: { 'Cache-Control': 'private, no-store' } });
  if (!getVisitor(req))
    res.cookies.set(cookie, id, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 365 });
  return res;
}
export async function GET(req: NextRequest) {
  const visitor = getVisitor(req);
  if (!visitor) return send(req, crypto.randomUUID(), { saved: [], progress: {} });
  const [saved, progress] = await Promise.all([
    db
      .select({ url: bookmarks.href })
      .from(bookmarks)
      .where(eq(bookmarks.visitor, visitor))
      .orderBy(desc(bookmarks.added)),
    db.select({ unit: scores.unit, score: scores.best }).from(scores).where(eq(scores.visitor, visitor)),
  ]);
  return send(req, visitor, {
    saved: saved.map((s) => s.url).filter((href) => catalogByUrl.has(href)),
    progress: Object.fromEntries(progress.map((row) => [row.unit, row.score])),
  });
}
const badRequest = () => NextResponse.json({ error: 'Invalid request' }, { status: 400 });
export async function POST(req: NextRequest) {
  if (
    !req.headers.get('content-type')?.startsWith('application/json') ||
    Number(req.headers.get('content-length')) > 2048
  )
    return badRequest();
  const input = await req.json().catch(() => null);
  const visitor = getVisitor(req) ?? crypto.randomUUID();
  if (input?.action === 'bookmark' && typeof input.saved === 'boolean' && catalogByUrl.has(input.href)) {
    const href: string = input.href;
    if (input.saved) await db.insert(bookmarks).values({ visitor, href }).onConflictDoNothing();
    else await db.delete(bookmarks).where(and(eq(bookmarks.visitor, visitor), eq(bookmarks.href, href)));
    return send(req, visitor, { ok: true });
  }
  if (input?.action === 'quiz') {
    const lesson = units.find((u) => u.id === input.id);
    const answers: unknown[] = input.answers;
    if (
      !lesson ||
      !Array.isArray(answers) ||
      answers.length !== lesson.questions.length ||
      !answers.every(
        (n, i) => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < lesson.questions[i].choices.length,
      )
    )
      return badRequest();
    const best = lesson.questions.reduce((n, q, i) => n + Number(q.correct === answers[i]), 0);
    const [result] = await db
      .insert(scores)
      .values({ visitor, unit: lesson.id, best })
      .onConflictDoUpdate({
        target: [scores.visitor, scores.unit],
        set: {
          best: sql`greatest(${scores.best},excluded.best)`,
          attempts: sql`${scores.attempts} + 1`,
          updated: new Date(),
        },
      })
      .returning({ best: scores.best });
    return send(req, visitor, result);
  }
  return badRequest();
}
