import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectIdeaSchema, updateProjectIdeaSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Project Ideas routes using memory storage
  
  // GET /api/project-ideas - List all ideas with optional filters
  app.get("/api/project-ideas", async (req, res) => {
    try {
      const { category, status, search } = req.query;
      
      // Get all ideas first
      let ideas = await storage.getAllProjectIdeas();
      
      // Apply filters
      if (category) {
        ideas = ideas.filter(idea => idea.category === category);
      }
      if (status) {
        ideas = ideas.filter(idea => idea.status === status);
      }
      if (search) {
        const searchTerm = search.toString().toLowerCase();
        ideas = ideas.filter(idea => 
          idea.title.toLowerCase().includes(searchTerm) ||
          idea.description.toLowerCase().includes(searchTerm)
        );
      }
      
      res.json(ideas);
    } catch (error) {
      res.status(500).json({ 
        message: "Failed to fetch project ideas",
        error: error.message 
      });
    }
  });

  // GET /api/project-ideas/:id - Get specific idea
  app.get("/api/project-ideas/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const idea = await storage.getProjectIdea(id);
      
      if (!idea) {
        return res.status(404).json({ message: "Project idea not found" });
      }
      
      res.json(idea);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // POST /api/project-ideas - Create new idea
  app.post("/api/project-ideas", async (req, res) => {
    try {
      const validatedData = insertProjectIdeaSchema.parse(req.body);
      const idea = await storage.createProjectIdea(validatedData);
      res.status(201).json(idea);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  });

  // PUT /api/project-ideas/:id - Update idea
  app.put("/api/project-ideas/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateProjectIdeaSchema.parse(req.body);
      
      // Check if idea exists
      const existingIdea = await storage.getProjectIdea(id);
      if (!existingIdea) {
        return res.status(404).json({ message: "Project idea not found" });
      }
      
      const updatedIdea = await storage.updateProjectIdea(id, validatedData);
      res.json(updatedIdea);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ message: error.message });
      }
    }
  });

  // DELETE /api/project-ideas/:id - Delete idea
  app.delete("/api/project-ideas/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      // Check if idea exists
      const existingIdea = await storage.getProjectIdea(id);
      if (!existingIdea) {
        return res.status(404).json({ message: "Project idea not found" });
      }
      
      const deleted = await storage.deleteProjectIdea(id);
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(500).json({ message: "Failed to delete project idea" });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
