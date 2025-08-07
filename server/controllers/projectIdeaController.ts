import { Request, Response } from "express";
import { ProjectIdeaService } from "../services/projectIdeaService";
import { insertProjectIdeaSchema, updateProjectIdeaSchema } from "@shared/schema";
import { ZodError } from "zod";

export class ProjectIdeaController {
  private service: ProjectIdeaService;

  constructor() {
    this.service = new ProjectIdeaService();
  }

  // GET /api/project-ideas
  getAllIdeas = async (req: Request, res: Response): Promise<void> => {
    try {
      const { category, status, search } = req.query;
      
      const ideas = await this.service.filterIdeas(
        category as string,
        status as string,
        search as string
      );
      
      res.json(ideas);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch project ideas",
        error: error.message 
      });
    }
  };

  // GET /api/project-ideas/:id
  getIdeaById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const idea = await this.service.getIdeaById(id);
      res.json(idea);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 500;
      res.status(statusCode).json({ 
        message: error.message 
      });
    }
  };

  // POST /api/project-ideas
  createIdea = async (req: Request, res: Response): Promise<void> => {
    try {
      const validatedData = insertProjectIdeaSchema.parse(req.body);
      const idea = await this.service.createIdea(validatedData);
      res.status(201).json(idea);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          message: error.message 
        });
      }
    }
  };

  // PUT /api/project-ideas/:id
  updateIdea = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const validatedData = updateProjectIdeaSchema.parse(req.body);
      const idea = await this.service.updateIdea(id, validatedData);
      res.json(idea);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      } else {
        const statusCode = error.message.includes("not found") ? 404 : 500;
        res.status(statusCode).json({ 
          message: error.message 
        });
      }
    }
  };

  // DELETE /api/project-ideas/:id
  deleteIdea = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      await this.service.deleteIdea(id);
      res.status(204).send();
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 500;
      res.status(statusCode).json({ 
        message: error.message 
      });
    }
  };
}
