export interface ProjectIdea {
  id: string;
  title: string;
  description: string;
  category: "ecommerce" | "saas" | "content" | "education" | "marketplace" | "fintech" | "health" | "productivity";
  status: "draft" | "in-progress" | "completed" | "archived";
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectIdeaRequest {
  title: string;
  description: string;
  category: ProjectIdea["category"];
  status?: ProjectIdea["status"];
}

export interface UpdateProjectIdeaRequest {
  title?: string;
  description?: string;
  category?: ProjectIdea["category"];
  status?: ProjectIdea["status"];
}

export const CATEGORIES = [
  { value: "ecommerce", label: "E-commerce" },
  { value: "saas", label: "SaaS Tools" },
  { value: "content", label: "Content Management" },
  { value: "education", label: "Education" },
  { value: "marketplace", label: "Marketplace" },
  { value: "fintech", label: "FinTech" },
  { value: "health", label: "Healthcare" },
  { value: "productivity", label: "Productivity" },
] as const;

export const STATUSES = [
  { value: "draft", label: "Draft" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
] as const;

export const getCategoryLabel = (category: string) => {
  return CATEGORIES.find(c => c.value === category)?.label || category;
};

export const getStatusLabel = (status: string) => {
  return STATUSES.find(s => s.value === status)?.label || status;
};

export const getCategoryColor = (category: string) => {
  const colors = {
    ecommerce: "bg-blue-100 text-blue-800",
    saas: "bg-indigo-100 text-indigo-800",
    content: "bg-purple-100 text-purple-800",
    education: "bg-green-100 text-green-800",
    marketplace: "bg-yellow-100 text-yellow-800",
    fintech: "bg-red-100 text-red-800",
    health: "bg-pink-100 text-pink-800",
    productivity: "bg-orange-100 text-orange-800",
  };
  return colors[category] || "bg-gray-100 text-gray-800";
};

export const getStatusColor = (status: string) => {
  const colors = {
    draft: "bg-gray-100 text-gray-800",
    "in-progress": "bg-emerald-100 text-emerald-800",
    completed: "bg-blue-100 text-blue-800",
    archived: "bg-slate-100 text-slate-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
};
