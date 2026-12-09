import {
  pgTable,
  serial,
  varchar,
  decimal,
  integer,
  timestamp,
} from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),

  name: varchar("name", { length: 255 }).notNull(),

  slug: varchar("slug", { length: 255 })
    .notNull()
    .unique(),

  description: varchar("description", {
    length: 1000,
  }).notNull(),

  price: decimal("price", {
    precision: 10,
    scale: 2,
  }).notNull(),

  stock: integer("stock")
    .notNull()
    .default(0),

  frontImage: varchar("front_image", {
    length: 500,
  }).notNull(),

  backImage: varchar("back_image", {
    length: 500,
  }).notNull(),

  color: varchar("color", {
    length: 100,
  }),

  composition: varchar("composition", {
    length: 255,
  }),

  weight: varchar("weight", {
    length: 100,
  }),

  fit: varchar("fit", {
    length: 100,
  }),

  feel: varchar("feel", {
    length: 255,
  }),

  createdAt: timestamp("created_at")
    .defaultNow()
    .notNull(),
});