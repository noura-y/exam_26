import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const listingsTable = pgTable('listings', {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  price: text().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
})