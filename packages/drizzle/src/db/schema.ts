import {
  boolean,
  foreignKey,
  integer,
  pgTable,
  serial,
  text,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

export const user = pgTable(
  'User',
  {
    id: serial().primaryKey(),
    email: text().notNull(),
    name: text(),
  },
  (table) => [uniqueIndex('User_email_key').on(table.email)],
)

export const post = pgTable(
  'Post',
  {
    id: serial().primaryKey(),
    title: text().notNull(),
    content: text(),
    published: boolean().notNull().default(false),
    authorId: integer().notNull(),
  },
  (table) => [
    foreignKey({
      name: 'Post_authorId_fkey',
      columns: [table.authorId],
      foreignColumns: [user.id],
    })
      .onDelete('restrict')
      .onUpdate('cascade'),
  ],
)
