import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const categoryEnum = pgEnum("category", [
  "ecommerce",
  "saas", 
  "content",
  "education",
  "marketplace",
  "fintech",
  "health",
  "productivity"
]);

export const statusEnum = pgEnum("status", [
  "draft",
  "in-progress", 
  "completed",
  "archived"
]);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const projectIdeas = pgTable("project_ideas", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: categoryEnum("category").notNull(),
  status: statusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertProjectIdeaSchema = createInsertSchema(projectIdeas).pick({
  title: true,
  description: true,
  category: true,
  status: true,
});

export const updateProjectIdeaSchema = createInsertSchema(projectIdeas).pick({
  title: true,
  description: true,
  category: true,
  status: true,
}).partial();

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type ProjectIdea = typeof projectIdeas.$inferSelect;
export type InsertProjectIdea = z.infer<typeof insertProjectIdeaSchema>;
export type UpdateProjectIdea = z.infer<typeof updateProjectIdeaSchema>;
