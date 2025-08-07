import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectIdeaForm } from "@/components/project-ideas/project-idea-form";
import { Modal } from "@/components/ui/modal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { CreateProjectIdeaRequest } from "@/types/project-idea";
import { useToast } from "@/hooks/use-toast";

interface SaaSHeaderProps {
  title: string;
  subtitle: string;
  showActions?: boolean;
}

export function SaaSHeader({ title, subtitle, showActions = false }: SaaSHeaderProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Create mutation for new project ideas
  const createMutation = useMutation({
    mutationFn: async (data: CreateProjectIdeaRequest) => {
      const response = await apiRequest("POST", "/api/project-ideas", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/project-ideas"] });
      setIsCreateModalOpen(false);
      toast({
        title: "Success",
        description: "Project idea created successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to create project idea: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const handleCreateIdea = async (formData: any) => {
    const data: CreateProjectIdeaRequest = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      status: formData.status || "draft",
    };
    await createMutation.mutateAsync(data);
  };

  return (
    <>
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-white" data-testid="text-page-title">
              {title}
            </h1>
            <p className="text-sm text-slate-400" data-testid="text-page-subtitle">
              {subtitle}
            </p>
          </div>
          
          {showActions && (
            <div className="flex items-center space-x-4">
              {/* Model Selector */}
              <div className="relative">
                <select 
                  className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  data-testid="select-model"
                >
                  <option>GPT-4 Turbo</option>
                  <option>Mistral 7B (OSS)</option>
                  <option>Phi-3 Medium (OSS)</option>
                  <option>Claude 3.5</option>
                </select>
              </div>

              <Button 
                className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center space-x-2"
                onClick={() => setIsCreateModalOpen(true)}
                data-testid="button-add-idea"
              >
                <Plus size={16} />
                <span>Add Idea</span>
              </Button>
            </div>
          )}
        </div>
      </header>

      {/* Create Modal - only show on project ideas page */}
      {showActions && (
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          title="Create New Project Idea"
          subtitle="Describe your SaaS concept and let AI help you build it"
        >
          <ProjectIdeaForm
            onSubmit={handleCreateIdea}
            onCancel={() => setIsCreateModalOpen(false)}
            isLoading={createMutation.isPending}
          />
        </Modal>
      )}
    </>
  );
}