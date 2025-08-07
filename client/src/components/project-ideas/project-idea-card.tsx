import { MoreVertical, Wand2, Edit, Trash2, ExternalLink } from "lucide-react";
import { ProjectIdea, getCategoryColor, getStatusColor, getCategoryLabel, getStatusLabel } from "@/types/project-idea";
import { formatDistanceToNow } from "date-fns";

interface ProjectIdeaCardProps {
  idea: ProjectIdea;
  onEdit: (idea: ProjectIdea) => void;
  onDelete: (id: string) => void;
  onGenerate: (idea: ProjectIdea) => void;
}

export function ProjectIdeaCard({ idea, onEdit, onDelete, onGenerate }: ProjectIdeaCardProps) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this idea?")) {
      onDelete(idea.id);
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
  };

  const isCompleted = idea.status === "completed";

  return (
    <div 
      className="bg-slate-800 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-colors group"
      data-testid={`card-project-idea-${idea.id}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 
            className="text-lg font-semibold text-white mb-2"
            data-testid={`text-idea-title-${idea.id}`}
          >
            {idea.title}
          </h3>
          <span 
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(idea.category)}`}
            data-testid={`badge-category-${idea.id}`}
          >
            {getCategoryLabel(idea.category)}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span 
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(idea.status)}`}
            data-testid={`badge-status-${idea.id}`}
          >
            {getStatusLabel(idea.status)}
          </span>
          <div className="relative">
            <button 
              className="text-slate-400 hover:text-white transition-colors p-1"
              data-testid={`button-options-${idea.id}`}
            >
              <MoreVertical size={16} />
            </button>
          </div>
        </div>
      </div>
      
      <p 
        className="text-slate-300 text-sm mb-4 line-clamp-3"
        data-testid={`text-description-${idea.id}`}
      >
        {idea.description}
      </p>
      
      <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
        <span data-testid={`text-created-${idea.id}`}>
          Created {formatDate(idea.createdAt)}
        </span>
        <span data-testid={`text-updated-${idea.id}`}>
          Updated {formatDate(idea.updatedAt)}
        </span>
      </div>
      
      <div className="flex items-center space-x-3">
        {isCompleted ? (
          <button 
            className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg py-2 px-3 text-sm font-medium transition-colors flex items-center justify-center space-x-2"
            onClick={() => onGenerate(idea)}
            data-testid={`button-view-app-${idea.id}`}
          >
            <ExternalLink size={16} />
            <span>View App</span>
          </button>
        ) : (
          <button 
            className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg py-2 px-3 text-sm font-medium transition-colors flex items-center justify-center space-x-2"
            onClick={() => onGenerate(idea)}
            data-testid={`button-generate-${idea.id}`}
          >
            <Wand2 size={16} />
            <span>Generate</span>
          </button>
        )}
        <button 
          className="text-slate-400 hover:text-white transition-colors p-2"
          onClick={() => onEdit(idea)}
          title="Edit"
          data-testid={`button-edit-${idea.id}`}
        >
          <Edit size={16} />
        </button>
        <button 
          className="text-slate-400 hover:text-red-400 transition-colors p-2"
          onClick={handleDelete}
          title="Delete"
          data-testid={`button-delete-${idea.id}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
