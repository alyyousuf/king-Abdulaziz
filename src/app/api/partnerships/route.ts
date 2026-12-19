import { db } from '@/db';
import { inquiries } from '@/db/schema';
import { and, eq, gt } from 'drizzle-orm';

export async function POST(request: Request) {
  const invalid = () => Response.json({ error: 'Invalid form' }, { status: 400 });
  if (
    !request.headers.get('content-type')?.startsWith('application/json') ||
    Number(request.headers.get('content-length')) > 12000
  )
    return invalid();
  const fields = await request.json().catch(() => null);
  if (!fields || typeof fields !== 'object') return invalid();
  const read = (key: string) => (typeof fields[key] === 'string' ? (fields[key].trim() as string) : '');
  const organization = read('organization'),
    email = read('email').toLowerCase(),
    message = read('message'),
    interest = read('interest');
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 240 ||
    organization.length < 2 ||
    organization.length > 120 ||
    message.length < 10 ||
    message.length > 2000 ||
    !['collection', 'review', 'technology', 'learning', 'support'].includes(interest)
  )
    return invalid();
  const recent = await db
    .select({ date: inquiries.received })
    .from(inquiries)
    .where(and(eq(inquiries.email, email), gt(inquiries.received, new Date(Date.now() - 3600000))))
    .limit(4);
  if (recent.length >= 4) return Response.json({ error: 'Please wait' }, { status: 429 });
  const [record] = await db
    .insert(inquiries)
    .values({ email, message, organization, interest })
    .returning({ reference: inquiries.id });
  return Response.json({ reference: record.reference.slice(0, 8).toUpperCase() }, { status: 201 });
}
