import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Search, Star, Download, Eye, Github, ExternalLink, Filter, Code, Zap, Heart } from "lucide-react";
import { Link } from "wouter";

interface Template {
  id: string;
  name: string;
  description: string;
  category: string;
  technologies: string[];
  stars: number;
  downloads: number;
  author: string;
  github?: string;
  demo?: string;
  featured: boolean;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export default function Templates() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");

  const templates: Template[] = [
    {
      id: "1",
      name: "E-commerce Starter",
      description: "Complete e-commerce solution with cart, payments, and admin dashboard",
      category: "ecommerce",
      technologies: ["React", "Node.js", "Stripe", "PostgreSQL"],
      stars: 2840,
      downloads: 15420,
      author: "community",
      github: "https://github.com/vibeforge/ecommerce-starter",
      demo: "https://ecommerce-demo.vibeforge.dev",
      featured: true,
      difficulty: "intermediate"
    },
    {
      id: "2",
      name: "SaaS Dashboard",
      description: "Modern SaaS dashboard with authentication, billing, and analytics",
      category: "productivity",
      technologies: ["Next.js", "Supabase", "Tailwind", "Prisma"],
      stars: 1920,
      downloads: 8340,
      author: "vibeforge-team",
      github: "https://github.com/vibeforge/saas-dashboard",
      demo: "https://saas-demo.vibeforge.dev",
      featured: true,
      difficulty: "advanced"
    },
    {
      id: "3",
      name: "Social Media App",
      description: "Social platform with posts, comments, likes, and real-time chat",
      category: "social",
      technologies: ["React", "Firebase", "Socket.io", "Material-UI"],
      stars: 1456,
      downloads: 7280,
      author: "opensource-dev",
      github: "https://github.com/vibeforge/social-app",
      featured: false,
      difficulty: "intermediate"
    },
    {
      id: "4",
      name: "Learning Management System",
      description: "Educational platform with courses, videos, quizzes, and progress tracking",
      category: "education",
      technologies: ["Vue.js", "Express", "MongoDB", "Video.js"],
      stars: 980,
      downloads: 4560,
      author: "edu-team",
      github: "https://github.com/vibeforge/lms-template",
      featured: false,
      difficulty: "advanced"
    },
    {
      id: "5",
      name: "Blog Template",
      description: "Clean and modern blog template with CMS integration",
      category: "productivity",
      technologies: ["Gatsby", "Contentful", "GraphQL", "CSS-in-JS"],
      stars: 756,
      downloads: 3420,
      author: "content-creator",
      github: "https://github.com/vibeforge/blog-template",
      demo: "https://blog-demo.vibeforge.dev",
      featured: false,
      difficulty: "beginner"
    },
    {
      id: "6",
      name: "Healthcare Portal",
      description: "Patient management system with appointments and medical records",
      category: "healthcare",
      technologies: ["React", "Django", "PostgreSQL", "Redis"],
      stars: 445,
      downloads: 1890,
      author: "health-dev",
      github: "https://github.com/vibeforge/healthcare-portal",
      featured: false,
      difficulty: "advanced"
    }
  ];

  const categories = [
    { value: "", label: "All Categories" },
    { value: "ecommerce", label: "E-commerce" },
    { value: "productivity", label: "Productivity" },
    { value: "social", label: "Social" },
    { value: "education", label: "Education" },
    { value: "healthcare", label: "Healthcare" },
    { value: "fintech", label: "Fintech" },
    { value: "gaming", label: "Gaming" },
    { value: "ai-ml", label: "AI/ML" }
  ];

  const difficulties = [
    { value: "", label: "All Levels" },
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" }
  ];

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = !categoryFilter || template.category === categoryFilter;
    const matchesDifficulty = !difficultyFilter || template.difficulty === difficultyFilter;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const featuredTemplates = filteredTemplates.filter(template => template.featured);
  const regularTemplates = filteredTemplates.filter(template => !template.featured);

  const categoryColors: Record<string, string> = {
    "ecommerce": "emerald",
    "fintech": "blue",
    "healthcare": "red",
    "education": "purple",
    "productivity": "orange",
    "social": "pink",
    "gaming": "indigo",
    "ai-ml": "yellow"
  };

  const difficultyColors: Record<string, string> = {
    "beginner": "green",
    "intermediate": "yellow",
    "advanced": "red"
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-templates-title">
          Project Templates
        </h1>
        <p className="text-lg text-purple-100" data-testid="text-templates-description">
          Jumpstart your projects with proven open source templates
        </p>
      </div>

      {/* Filters */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Filter className="mr-2 h-5 w-5" />
            Find Templates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <Input
                placeholder="Search templates, technologies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-700 border-slate-600 text-white"
                data-testid="input-template-search"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white" data-testid="select-category-filter">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700 border-slate-600 text-white" data-testid="select-difficulty-filter">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map(difficulty => (
                  <SelectItem key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-slate-400" data-testid="text-results-count">
          {filteredTemplates.length} templates found
        </p>
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Heart className="h-4 w-4 text-red-500" />
          <span>Featured</span>
          <Star className="h-4 w-4 text-yellow-500" />
          <span>Popular</span>
        </div>
      </div>

      {/* Featured Templates */}
      {featuredTemplates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
            <Heart className="mr-2 h-5 w-5 text-red-500" />
            Featured Templates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTemplates.map((template) => (
              <Card key={template.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                      <CardDescription className="text-slate-400 mt-1">
                        by {template.author}
                      </CardDescription>
                    </div>
                    <Heart className="h-4 w-4 text-red-500" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-300 text-sm line-clamp-2">{template.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className={`border-${categoryColors[template.category] || 'gray'}-500 text-${categoryColors[template.category] || 'gray'}-500`}>
                      {template.category}
                    </Badge>
                    <Badge variant="outline" className={`border-${difficultyColors[template.difficulty]}-500 text-${difficultyColors[template.difficulty]}-500`}>
                      {template.difficulty}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {template.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {template.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{template.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        {template.stars.toLocaleString()}
                      </div>
                      <div className="flex items-center">
                        <Download className="h-4 w-4 mr-1" />
                        {template.downloads.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-slate-700" />

                  <div className="flex space-x-2">
                    <Link href="/project-ideas">
                      <Button size="sm" className="flex-1" data-testid={`button-use-template-${template.id}`}>
                        <Zap className="mr-2 h-4 w-4" />
                        Use Template
                      </Button>
                    </Link>
                    {template.github && (
                      <Button size="sm" variant="outline" asChild data-testid={`button-github-${template.id}`}>
                        <a href={template.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {template.demo && (
                      <Button size="sm" variant="outline" asChild data-testid={`button-demo-${template.id}`}>
                        <a href={template.demo} target="_blank" rel="noopener noreferrer">
                          <Eye className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Regular Templates */}
      {regularTemplates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">All Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularTemplates.map((template) => (
              <Card key={template.id} className="bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
                <CardHeader>
                  <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                  <CardDescription className="text-slate-400">
                    by {template.author}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-300 text-sm line-clamp-2">{template.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className={`border-${categoryColors[template.category] || 'gray'}-500 text-${categoryColors[template.category] || 'gray'}-500`}>
                      {template.category}
                    </Badge>
                    <Badge variant="outline" className={`border-${difficultyColors[template.difficulty]}-500 text-${difficultyColors[template.difficulty]}-500`}>
                      {template.difficulty}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {template.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {template.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{template.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        {template.stars.toLocaleString()}
                      </div>
                      <div className="flex items-center">
                        <Download className="h-4 w-4 mr-1" />
                        {template.downloads.toLocaleString()}
                      </div>
                    </div>
                  </div>

                  <Separator className="bg-slate-700" />

                  <div className="flex space-x-2">
                    <Link href="/project-ideas">
                      <Button size="sm" className="flex-1" data-testid={`button-use-template-${template.id}`}>
                        <Zap className="mr-2 h-4 w-4" />
                        Use Template
                      </Button>
                    </Link>
                    {template.github && (
                      <Button size="sm" variant="outline" asChild data-testid={`button-github-${template.id}`}>
                        <a href={template.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    {template.demo && (
                      <Button size="sm" variant="outline" asChild data-testid={`button-demo-${template.id}`}>
                        <a href={template.demo} target="_blank" rel="noopener noreferrer">
                          <Eye className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* No Results */}
      {filteredTemplates.length === 0 && (
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="py-12 text-center">
            <Code className="h-12 w-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No templates found</h3>
            <p className="text-slate-400 mb-4">Try adjusting your search criteria or filters</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setCategoryFilter("");
                setDifficultyFilter("");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}