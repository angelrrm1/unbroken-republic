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
 
stock: integer("stock").notNull(),
 
imageUrl: varchar("image_url", {
length: 500,
}).notNull(),
 
createdAt: timestamp("created_at")
.defaultNow()
.notNull(),
});