import { ProjectIdeaModel } from "../models/projectIdeaModel";
import { type ProjectIdea, type InsertProjectIdea, type UpdateProjectIdea } from "@shared/schema";

export class ProjectIdeaService {
  private model: ProjectIdeaModel;

  constructor() {
    this.model = new ProjectIdeaModel();
  }

  async getAllIdeas(): Promise<ProjectIdea[]> {
    try {
      return await this.model.findAll();
    } catch (error) {
      throw new Error(`Failed to fetch project ideas: ${error.message}`);
    }
  }

  async getIdeaById(id: string): Promise<ProjectIdea> {
    if (!id) {
      throw new Error("Project idea ID is required");
    }

    try {
      const idea = await this.model.findById(id);
      if (!idea) {
        throw new Error("Project idea not found");
      }
      return idea;
    } catch (error) {
      throw new Error(`Failed to fetch project idea: ${error.message}`);
    }
  }

  async createIdea(data: InsertProjectIdea): Promise<ProjectIdea> {
    if (!data.title?.trim()) {
      throw new Error("Project title is required");
    }
    
    if (!data.description?.trim()) {
      throw new Error("Project description is required");
    }

    if (!data.category) {
      throw new Error("Project category is required");
    }

    try {
      return await this.model.create(data);
    } catch (error) {
      throw new Error(`Failed to create project idea: ${error.message}`);
    }
  }

  async updateIdea(id: string, data: UpdateProjectIdea): Promise<ProjectIdea> {
    if (!id) {
      throw new Error("Project idea ID is required");
    }

    // Check if idea exists first
    await this.getIdeaById(id);

    try {
      const updatedIdea = await this.model.update(id, data);
      if (!updatedIdea) {
        throw new Error("Failed to update project idea");
      }
      return updatedIdea;
    } catch (error) {
      throw new Error(`Failed to update project idea: ${error.message}`);
    }
  }

  async deleteIdea(id: string): Promise<void> {
    if (!id) {
      throw new Error("Project idea ID is required");
    }

    // Check if idea exists first
    await this.getIdeaById(id);

    try {
      const deleted = await this.model.delete(id);
      if (!deleted) {
        throw new Error("Failed to delete project idea");
      }
    } catch (error) {
      throw new Error(`Failed to delete project idea: ${error.message}`);
    }
  }

  async filterIdeas(category?: string, status?: string, searchTerm?: string): Promise<ProjectIdea[]> {
    try {
      let ideas: ProjectIdea[] = [];

      if (category && status) {
        // If both filters, get all and filter manually
        ideas = await this.model.findAll();
        ideas = ideas.filter(idea => 
          idea.category === category && 
          idea.status === status
        );
      } else if (category) {
        ideas = await this.model.findByCategory(category);
      } else if (status) {
        ideas = await this.model.findByStatus(status);
      } else {
        ideas = await this.model.findAll();
      }

      // Apply search filter if provided
      if (searchTerm?.trim()) {
        ideas = ideas.filter(idea => 
          idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          idea.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      return ideas;
    } catch (error) {
      throw new Error(`Failed to filter project ideas: ${error.message}`);
    }
  }
}
