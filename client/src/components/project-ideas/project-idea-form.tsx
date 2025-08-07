import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CATEGORIES, STATUSES, ProjectIdea } from "@/types/project-idea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Brain, Wand2 } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Project title is required").max(100, "Title must be under 100 characters"),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000, "Description must be under 1000 characters"),
  category: z.enum(["ecommerce", "saas", "content", "education", "marketplace", "fintech", "health", "productivity"]),
  status: z.enum(["draft", "in-progress", "completed", "archived"]).optional(),
  enhanceWithAI: z.boolean().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface ProjectIdeaFormProps {
  idea?: ProjectIdea;
  onSubmit: (data: FormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProjectIdeaForm({ idea, onSubmit, onCancel, isLoading }: ProjectIdeaFormProps) {
  const isEdit = !!idea;
  
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: idea?.title || "",
      description: idea?.description || "",
      category: idea?.category || undefined,
      status: idea?.status || "draft",
      enhanceWithAI: false,
    },
  });

  const handleSubmit = async (data: FormData) => {
    try {
      await onSubmit(data);
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="p-6 space-y-6" data-testid="form-project-idea">
      {/* Title Field */}
      <div>
        <Label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">
          Project Title *
        </Label>
        <Input
          id="title"
          type="text"
          placeholder="e.g., Smart Expense Tracker"
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          {...form.register("title")}
          data-testid="input-title"
        />
        {form.formState.errors.title && (
          <p className="text-red-400 text-xs mt-1" data-testid="error-title">
            {form.formState.errors.title.message}
          </p>
        )}
      </div>

      {/* Category Field */}
      <div>
        <Label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
          Category *
        </Label>
        <Select
          value={form.watch("category")}
          onValueChange={(value) => form.setValue("category", value as any)}
        >
          <SelectTrigger 
            className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            data-testid="select-category"
          >
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent className="bg-slate-700 border border-slate-600">
            {CATEGORIES.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {form.formState.errors.category && (
          <p className="text-red-400 text-xs mt-1" data-testid="error-category">
            {form.formState.errors.category.message}
          </p>
        )}
      </div>

      {/* Status Field (only for edit) */}
      {isEdit && (
        <div>
          <Label htmlFor="status" className="block text-sm font-medium text-slate-300 mb-2">
            Status
          </Label>
          <Select
            value={form.watch("status")}
            onValueChange={(value) => form.setValue("status", value as any)}
          >
            <SelectTrigger 
              className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              data-testid="select-status"
            >
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-700 border border-slate-600">
              {STATUSES.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Description Field */}
      <div>
        <Label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">
          Description *
        </Label>
        <Textarea
          id="description"
          rows={4}
          placeholder="Describe your project idea, target audience, key features, and any specific requirements..."
          className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
          {...form.register("description")}
          data-testid="textarea-description"
        />
        <p className="text-xs text-slate-400 mt-2">
          Be as detailed as possible to get better AI-generated results.
        </p>
        {form.formState.errors.description && (
          <p className="text-red-400 text-xs mt-1" data-testid="error-description">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      {/* AI Enhancement (only for create) */}
      {!isEdit && (
        <div className="bg-slate-700 rounded-lg p-4 border border-slate-600">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-lg flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-white">AI Prompt Enhancement</h3>
              <p className="text-xs text-slate-400">Let AI suggest improvements to your idea</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="enhanceWithAI"
                checked={form.watch("enhanceWithAI")}
                onCheckedChange={(checked) => form.setValue("enhanceWithAI", checked as boolean)}
                className="w-4 h-4 text-indigo-500 bg-slate-600 border-slate-500 rounded focus:ring-indigo-500 focus:ring-2"
                data-testid="checkbox-enhance-ai"
              />
              <Label htmlFor="enhanceWithAI" className="text-sm text-slate-300 cursor-pointer">
                Enable AI suggestions and refinements
              </Label>
            </div>
          </div>
        </div>
      )}

      {/* Form Actions */}
      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-700">
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          disabled={isLoading}
          className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg px-6 py-2 text-sm font-medium transition-colors flex items-center space-x-2"
          data-testid="button-submit"
        >
          <Wand2 size={16} />
          <span>{isLoading ? "Saving..." : isEdit ? "Update Idea" : "Create Idea"}</span>
        </Button>
      </div>
    </form>
  );
}
