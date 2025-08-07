import { type User, type InsertUser, type ProjectIdea, type InsertProjectIdea, type UpdateProjectIdea } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project Ideas CRUD operations
  getAllProjectIdeas(): Promise<ProjectIdea[]>;
  getProjectIdea(id: string): Promise<ProjectIdea | undefined>;
  createProjectIdea(idea: InsertProjectIdea): Promise<ProjectIdea>;
  updateProjectIdea(id: string, idea: UpdateProjectIdea): Promise<ProjectIdea | undefined>;
  deleteProjectIdea(id: string): Promise<boolean>;
  filterProjectIdeas(category?: string, status?: string): Promise<ProjectIdea[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projectIdeas: Map<string, ProjectIdea>;

  constructor() {
    this.users = new Map();
    this.projectIdeas = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllProjectIdeas(): Promise<ProjectIdea[]> {
    return Array.from(this.projectIdeas.values())
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  async getProjectIdea(id: string): Promise<ProjectIdea | undefined> {
    return this.projectIdeas.get(id);
  }

  async createProjectIdea(insertIdea: InsertProjectIdea): Promise<ProjectIdea> {
    const id = randomUUID();
    const now = new Date();
    const idea: ProjectIdea = { 
      ...insertIdea, 
      id, 
      createdAt: now,
      updatedAt: now
    };
    this.projectIdeas.set(id, idea);
    return idea;
  }

  async updateProjectIdea(id: string, updateData: UpdateProjectIdea): Promise<ProjectIdea | undefined> {
    const existingIdea = this.projectIdeas.get(id);
    if (!existingIdea) {
      return undefined;
    }

    const updatedIdea: ProjectIdea = {
      ...existingIdea,
      ...updateData,
      updatedAt: new Date()
    };
    
    this.projectIdeas.set(id, updatedIdea);
    return updatedIdea;
  }

  async deleteProjectIdea(id: string): Promise<boolean> {
    return this.projectIdeas.delete(id);
  }

  async filterProjectIdeas(category?: string, status?: string): Promise<ProjectIdea[]> {
    const allIdeas = await this.getAllProjectIdeas();
    
    return allIdeas.filter(idea => {
      const matchesCategory = !category || idea.category === category;
      const matchesStatus = !status || idea.status === status;
      return matchesCategory && matchesStatus;
    });
  }
}

export const storage = new MemStorage();
