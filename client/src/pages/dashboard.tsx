import { useQuery } from "@tanstack/react-query";
import { ProjectIdea } from "@/types/project-idea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart3, Plus, TrendingUp, Users, Zap, Code, Rocket, Heart } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  // Fetch project ideas for dashboard stats
  const { data: ideas = [] } = useQuery<ProjectIdea[]>({
    queryKey: ["/api/project-ideas"],
    queryFn: async () => {
      const response = await fetch("/api/project-ideas");
      if (!response.ok) throw new Error("Failed to fetch project ideas");
      return response.json();
    },
  });

  // Calculate stats
  const totalProjects = ideas.length;
  const activeProjects = ideas.filter(idea => idea.status === "in-progress").length;
  const completedProjects = ideas.filter(idea => idea.status === "completed").length;
  const draftProjects = ideas.filter(idea => idea.status === "draft").length;

  const recentIdeas = ideas.slice(0, 5);

  const stats = [
    {
      title: "Total Projects",
      value: totalProjects,
      icon: Code,
      color: "indigo",
      description: "Open source ideas created"
    },
    {
      title: "Active Projects",
      value: activeProjects,
      icon: Rocket,
      color: "emerald",
      description: "Currently in development"
    },
    {
      title: "Completed",
      value: completedProjects,
      icon: TrendingUp,
      color: "blue",
      description: "Successfully delivered"
    },
    {
      title: "Draft Ideas",
      value: draftProjects,
      icon: Heart,
      color: "purple",
      description: "Waiting to be started"
    }
  ];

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

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome-title">
          Welcome to VibeForge OSS+
        </h1>
        <p className="text-lg text-indigo-100 mb-6" data-testid="text-welcome-description">
          Create amazing open source SaaS projects with AI assistance. Turn your ideas into reality.
        </p>
        <div className="flex space-x-4">
          <Link href="/project-ideas">
            <Button className="bg-white text-indigo-600 hover:bg-indigo-50" data-testid="button-get-started">
              <Plus className="mr-2 h-4 w-4" />
              Create New Project
            </Button>
          </Link>
          <Link href="/templates">
            <Button variant="outline" className="border-white text-white hover:bg-white/10" data-testid="button-browse-templates">
              Browse Templates
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 text-${stat.color}-500`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                {stat.value}
              </div>
              <p className="text-xs text-slate-400">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Recent Project Ideas</CardTitle>
            <CardDescription className="text-slate-400">
              Your latest project concepts and their progress
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentIdeas.length === 0 ? (
              <div className="text-center py-8">
                <Code className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400 mb-4">No project ideas yet</p>
                <Link href="/project-ideas">
                  <Button variant="outline" data-testid="button-create-first-idea">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Your First Idea
                  </Button>
                </Link>
              </div>
            ) : (
              recentIdeas.map((idea) => (
                <div key={idea.id} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg" data-testid={`recent-idea-${idea.id}`}>
                  <div className="flex-1">
                    <h4 className="font-medium text-white">{idea.title}</h4>
                    <p className="text-sm text-slate-400 line-clamp-1">{idea.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className={`border-${categoryColors[idea.category] || 'gray'}-500 text-${categoryColors[idea.category] || 'gray'}-500`}>
                      {idea.category}
                    </Badge>
                    <Badge variant={idea.status === "completed" ? "default" : idea.status === "in-progress" ? "secondary" : "outline"}>
                      {idea.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
            {recentIdeas.length > 0 && (
              <Link href="/project-ideas">
                <Button variant="ghost" className="w-full text-indigo-400 hover:text-indigo-300" data-testid="button-view-all-ideas">
                  View All Project Ideas
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
            <CardDescription className="text-slate-400">
              Common tasks to get you started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/project-ideas">
              <Button variant="outline" className="w-full justify-start" data-testid="button-new-project-idea">
                <Plus className="mr-2 h-4 w-4" />
                Create New Project Idea
              </Button>
            </Link>
            <Link href="/templates">
              <Button variant="outline" className="w-full justify-start" data-testid="button-browse-templates-quick">
                <Zap className="mr-2 h-4 w-4" />
                Browse Project Templates
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="outline" className="w-full justify-start" data-testid="button-view-analytics">
                <BarChart3 className="mr-2 h-4 w-4" />
                View Analytics Dashboard
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start" disabled data-testid="button-export-data">
              <Users className="mr-2 h-4 w-4" />
              Export Project Data
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* OSS Features Section */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Open Source Features</CardTitle>
          <CardDescription className="text-slate-400">
            Built for the open source community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <h3 className="font-medium text-white mb-1">Community Driven</h3>
              <p className="text-sm text-slate-400">Built by developers, for developers</p>
            </div>
            <div className="text-center">
              <Code className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <h3 className="font-medium text-white mb-1">Open Source</h3>
              <p className="text-sm text-slate-400">Fully open source and customizable</p>
            </div>
            <div className="text-center">
              <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <h3 className="font-medium text-white mb-1">AI Powered</h3>
              <p className="text-sm text-slate-400">Enhanced with AI assistance</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}