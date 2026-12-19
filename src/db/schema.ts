import { integer, jsonb, pgTable, primaryKey, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import type { SearchEntry } from '@/lib/catalog';

// A versioned projection of the bilingual editorial catalogue, used for retrieval.
export const knowledge = pgTable('portal_knowledge', {
  href: text('href').primaryKey(),
  version: text('version').notNull(),
  kind: text('kind').notNull(),
  entry: jsonb('entry').$type<SearchEntry>().notNull(),
  links: text('links').array().notNull(),
});

export const bookmarks = pgTable(
  'portal_bookmarks',
  {
    visitor: uuid('visitor').notNull(),
    href: text('href').notNull(),
    added: timestamp('added', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.visitor, t.href] })],
);

export const scores = pgTable(
  'portal_learning',
  {
    visitor: uuid('visitor').notNull(),
    unit: text('unit').notNull(),
    best: integer('best').notNull(),
    attempts: integer('attempts').notNull().default(1),
    updated: timestamp('updated', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [primaryKey({ columns: [t.visitor, t.unit] })],
);

export const inquiries = pgTable('portal_partnerships', {
  id: uuid('id').primaryKey().defaultRandom(),
  organization: text('organization').notNull(),
  email: text('email').notNull(),
  interest: text('interest').notNull(),
  message: text('message').notNull(),
  received: timestamp('received', { withTimezone: true }).notNull().defaultNow(),
});
