import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { ProjectIdea, UpdateProjectIdeaRequest } from "@/types/project-idea";
import { FilterBar } from "@/components/project-ideas/filter-bar";
import { ProjectIdeasGrid } from "@/components/project-ideas/project-ideas-grid";
import { ProjectIdeaForm } from "@/components/project-ideas/project-idea-form";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/hooks/use-toast";

export default function ProjectIdeas() {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState<ProjectIdea | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Build query params
  const queryParams = new URLSearchParams();
  if (categoryFilter) queryParams.append("category", categoryFilter);
  if (statusFilter) queryParams.append("status", statusFilter);
  if (searchFilter) queryParams.append("search", searchFilter);

  // Fetch project ideas
  const { data: ideas = [], isLoading } = useQuery<ProjectIdea[]>({
    queryKey: ["/api/project-ideas", queryParams.toString()],
    queryFn: async () => {
      const response = await fetch(`/api/project-ideas?${queryParams}`);
      if (!response.ok) {
        throw new Error("Failed to fetch project ideas");
      }
      return response.json();
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateProjectIdeaRequest }) => {
      const response = await apiRequest("PUT", `/api/project-ideas/${id}`, data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/project-ideas"] });
      setIsEditModalOpen(false);
      setEditingIdea(null);
      toast({
        title: "Success",
        description: "Project idea updated successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to update project idea: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/project-ideas/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/project-ideas"] });
      toast({
        title: "Success",
        description: "Project idea deleted successfully!",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to delete project idea: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const handleUpdateIdea = async (formData: any) => {
    if (!editingIdea) return;
    
    const data: UpdateProjectIdeaRequest = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      status: formData.status,
    };
    await updateMutation.mutateAsync({ id: editingIdea.id, data });
  };

  const handleEditIdea = (idea: ProjectIdea) => {
    setEditingIdea(idea);
    setIsEditModalOpen(true);
  };

  const handleDeleteIdea = (id: string) => {
    deleteMutation.mutate(id);
  };

  const handleGenerateIdea = (idea: ProjectIdea) => {
    toast({
      title: "AI Generation Started",
      description: `Starting AI generation process for "${idea.title}"...`,
    });
    // TODO: Implement AI generation logic
  };

  return (
    <>
      <FilterBar
        category={categoryFilter}
        status={statusFilter}
        search={searchFilter}
        onCategoryChange={setCategoryFilter}
        onStatusChange={setStatusFilter}
        onSearchChange={setSearchFilter}
      />
      
      <ProjectIdeasGrid
        ideas={ideas}
        onEdit={handleEditIdea}
        onDelete={handleDeleteIdea}
        onGenerate={handleGenerateIdea}
        isLoading={isLoading}
      />

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingIdea(null);
        }}
        title="Edit Project Idea"
        subtitle="Update your project details"
      >
        <ProjectIdeaForm
          idea={editingIdea || undefined}
          onSubmit={handleUpdateIdea}
          onCancel={() => {
            setIsEditModalOpen(false);
            setEditingIdea(null);
          }}
          isLoading={updateMutation.isPending}
        />
      </Modal>
    </>
  );
}