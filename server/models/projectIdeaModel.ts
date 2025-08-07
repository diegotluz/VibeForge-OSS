import { createClient } from "@supabase/supabase-js";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { projectIdeas, type ProjectIdea, type InsertProjectIdea, type UpdateProjectIdea } from "@shared/schema";

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
  throw new Error("SUPABASE_URL and SUPABASE_SERVICE_KEY environment variables are required");
}

// Create Supabase client for auth and real-time features
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Create PostgreSQL connection for Drizzle ORM using Supabase database URL
// Extract project ID from Supabase URL
const projectId = process.env.SUPABASE_URL.replace('https://', '').replace('.supabase.co', '');
const connectionString = `postgresql://postgres.${projectId}:${process.env.SUPABASE_SERVICE_KEY}@aws-0-us-west-1.pooler.supabase.com:5432/postgres`;
const client = postgres(connectionString, { prepare: false });
const db = drizzle(client);

export class ProjectIdeaModel {
  async findAll(): Promise<ProjectIdea[]> {
    return await db.select().from(projectIdeas).orderBy(projectIdeas.updatedAt);
  }

  async findById(id: string): Promise<ProjectIdea | undefined> {
    const result = await db.select().from(projectIdeas).where(eq(projectIdeas.id, id));
    return result[0];
  }

  async create(data: InsertProjectIdea): Promise<ProjectIdea> {
    const result = await db.insert(projectIdeas).values({
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    }).returning();
    return result[0];
  }

  async update(id: string, data: UpdateProjectIdea): Promise<ProjectIdea | undefined> {
    const result = await db.update(projectIdeas)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(projectIdeas.id, id))
      .returning();
    return result[0];
  }

  async delete(id: string): Promise<boolean> {
    const result = await db.delete(projectIdeas).where(eq(projectIdeas.id, id));
    return result.rowCount > 0;
  }

  async findByCategory(category: string): Promise<ProjectIdea[]> {
    return await db.select().from(projectIdeas)
      .where(eq(projectIdeas.category, category as any))
      .orderBy(projectIdeas.updatedAt);
  }

  async findByStatus(status: string): Promise<ProjectIdea[]> {
    return await db.select().from(projectIdeas)
      .where(eq(projectIdeas.status, status as any))
      .orderBy(projectIdeas.updatedAt);
  }

  async search(searchTerm: string): Promise<ProjectIdea[]> {
    const result = await db.select().from(projectIdeas);
    return result.filter(idea => 
      idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
}
