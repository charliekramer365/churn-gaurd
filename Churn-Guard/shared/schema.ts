import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  stripeCustomerId: text("stripe_customer_id").notNull().unique(),
  email: text("email"),
  name: text("name"),
  riskScore: integer("risk_score").default(0),
  churnProbability: text("churn_probability").default("low"), // low, medium, high
  lastAnalyzed: timestamp("last_analyzed").defaultNow(),
  signals: jsonb("signals").$type<string[]>().default([]), 
  recommendations: jsonb("recommendations").$type<string[]>().default([]),
});

export const insertCustomerSchema = createInsertSchema(customers).omit({ id: true, lastAnalyzed: true });

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
