import { createHash } from 'node:crypto';
import { eq, sql } from 'drizzle-orm';
import { db } from '@/db';
import { knowledge } from '@/db/schema';
import { catalog, type SearchEntry } from '@/lib/catalog';

// Publish one consistent revision of the curated graph, even on concurrent cold starts.
const version = createHash('sha256').update(JSON.stringify(catalog)).digest('hex').slice(0, 24);
let reading: Promise<SearchEntry[]> | undefined;
async function loadEdition() {
  const read = () => db.select({ entry: knowledge.entry }).from(knowledge).where(eq(knowledge.version, version));
  let found = await read();
  if (found.length !== catalog.length) {
    await db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(90311294)`);
      const [check] = await tx
        .select({ n: sql<number>`count(*)::int` })
        .from(knowledge)
        .where(eq(knowledge.version, version));
      if (check.n === catalog.length) return;
      await tx
        .insert(knowledge)
        .values(
          catalog.map((entry) => ({ href: entry.href, version, kind: entry.kind, entry, links: entry.links })),
        )
        .onConflictDoUpdate({
          target: knowledge.href,
          set: { version, entry: sql`excluded.entry`, kind: sql`excluded.kind`, links: sql`excluded.links` },
        });
    });
    found = await read();
  }
  return found.map((row) => row.entry);
}
export function readKnowledge() {
  if (!reading)
    reading = loadEdition().catch((err) => {
      reading = undefined;
      throw err;
    });
  return reading;
}
