import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, decimal, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const crops = pgTable("crops", {
  id: varchar("id").primaryKey(),
  name: json("name").$type<{english: string, kannada: string}>().notNull(),
  description: json("description").$type<{english: string, kannada: string}>().notNull(),
  imageUrl: text("image_url").notNull(),
});

export const buyers = pgTable("buyers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: json("name").$type<{english: string, kannada: string}>().notNull(),
  place: json("place").$type<{english: string, kannada: string}>().notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  cropId: varchar("crop_id").notNull(),
  // Pricing information
  priceMin: decimal("price_min", { precision: 10, scale: 2 }),
  priceMax: decimal("price_max", { precision: 10, scale: 2 }),
  priceUnit: json("price_unit").$type<{english: string, kannada: string}>(),
  currency: text("currency").default("INR"),
  // Quantity requirements
  quantityMin: integer("quantity_min"),
  quantityMax: integer("quantity_max"),
  quantityUnit: json("quantity_unit").$type<{english: string, kannada: string}>(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertCropSchema = createInsertSchema(crops);
export const insertBuyerSchema = createInsertSchema(buyers);

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type Crop = typeof crops.$inferSelect;
export type Buyer = typeof buyers.$inferSelect;
export type InsertCrop = z.infer<typeof insertCropSchema>;
export type InsertBuyer = z.infer<typeof insertBuyerSchema>;
