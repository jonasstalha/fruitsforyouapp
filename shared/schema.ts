import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  lotNumber: text("lot_number").notNull().unique(),
  name: text("name").notNull(),
  variety: text("variety"),
  origin: text("origin").notNull(),
  originLocation: text("origin_location").notNull(),
  certification: text("certification"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const supplyChainStages = pgTable("supply_chain_stages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: varchar("product_id").references(() => products.id).notNull(),
  stage: text("stage").notNull(),
  date: text("date").notNull(),
  location: text("location"),
  description: text("description"),
  imageUrl: text("image_url"),
  completed: text("completed").notNull().default("true"),
  order: text("order").notNull(),
});

export const searchHistory = pgTable("search_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  lotNumber: text("lot_number").notNull(),
  productName: text("product_name").notNull(),
  origin: text("origin").notNull(),
  searchDate: timestamp("search_date").defaultNow(),
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

export const insertSupplyChainStageSchema = createInsertSchema(supplyChainStages).omit({
  id: true,
});

export const insertSearchHistorySchema = createInsertSchema(searchHistory).omit({
  id: true,
  searchDate: true,
});

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;
export type InsertSupplyChainStage = z.infer<typeof insertSupplyChainStageSchema>;
export type SupplyChainStage = typeof supplyChainStages.$inferSelect;
export type InsertSearchHistory = z.infer<typeof insertSearchHistorySchema>;
export type SearchHistory = typeof searchHistory.$inferSelect;

export interface TraceabilityData {
  product: Product;
  stages: SupplyChainStage[];
}
