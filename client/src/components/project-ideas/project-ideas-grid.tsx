import { Plus } from "lucide-react";
import { ProjectIdea } from "@/types/project-idea";
import { ProjectIdeaCard } from "./project-idea-card";

interface ProjectIdeasGridProps {
  ideas: ProjectIdea[];
  onEdit: (idea: ProjectIdea) => void;
  onDelete: (id: string) => void;
  onGenerate: (idea: ProjectIdea) => void;
  onNewIdea: () => void;
  isLoading?: boolean;
}

export function ProjectIdeasGrid({ 
  ideas, 
  onEdit, 
  onDelete, 
  onGenerate, 
  onNewIdea,
  isLoading 
}: ProjectIdeasGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div 
            key={index}
            className="bg-slate-800 border border-slate-700 rounded-xl p-6 animate-pulse"
            data-testid={`skeleton-card-${index}`}
          >
            <div className="h-4 bg-slate-700 rounded mb-4"></div>
            <div className="h-3 bg-slate-700 rounded mb-2"></div>
            <div className="h-3 bg-slate-700 rounded mb-4"></div>
            <div className="h-8 bg-slate-700 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (ideas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-slate-700 rounded-lg flex items-center justify-center mx-auto mb-4">
          <Plus className="text-slate-400" size={24} />
        </div>
        <h3 className="text-lg font-medium text-slate-300 mb-2" data-testid="text-empty-state-title">
          No project ideas found
        </h3>
        <p className="text-sm text-slate-400 mb-4" data-testid="text-empty-state-subtitle">
          Create your first SaaS project idea and generate it with AI
        </p>
        <button 
          className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg px-6 py-2 text-sm font-medium transition-colors"
          onClick={onNewIdea}
          data-testid="button-create-first-idea"
        >
          Create Your First Idea
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-project-ideas">
      {ideas.map((idea) => (
        <ProjectIdeaCard
          key={idea.id}
          idea={idea}
          onEdit={onEdit}
          onDelete={onDelete}
          onGenerate={onGenerate}
        />
      ))}
      
      {/* Add New Idea Card */}
      <div 
        className="bg-slate-800 border-2 border-dashed border-slate-600 rounded-xl p-6 hover:border-slate-500 transition-colors group cursor-pointer"
        onClick={onNewIdea}
        data-testid="card-add-new-idea"
      >
        <div className="text-center">
          <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-600 transition-colors">
            <Plus className="text-slate-400" size={20} />
          </div>
          <h3 className="text-lg font-medium text-slate-300 mb-2">Add New Idea</h3>
          <p className="text-sm text-slate-400">
            Create a new SaaS project idea and generate it with AI
          </p>
        </div>
      </div>
    </div>
  );
}
