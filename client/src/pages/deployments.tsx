import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Rocket, Clock, CheckCircle, XCircle, AlertCircle, Github, ExternalLink, Settings, Info } from "lucide-react";
import { Link } from "wouter";

interface Deployment {
  id: string;
  projectName: string;
  status: "deploying" | "success" | "failed" | "pending";
  environment: "production" | "staging" | "preview";
  url?: string;
  createdAt: string;
  duration?: string;
  commit?: string;
  author: string;
}

export default function Deployments() {
  // Mock deployment data - in a real app this would come from an API
  const deployments: Deployment[] = [
    {
      id: "1",
      projectName: "E-commerce Store",
      status: "success",
      environment: "production",
      url: "https://my-store.vibeforge.app",
      createdAt: "2024-01-15T10:30:00Z",
      duration: "2m 34s",
      commit: "abc123f",
      author: "john@example.com"
    },
    {
      id: "2",
      projectName: "SaaS Dashboard",
      status: "deploying",
      environment: "staging",
      createdAt: "2024-01-15T11:15:00Z",
      commit: "def456a",
      author: "sarah@example.com"
    },
    {
      id: "3",
      projectName: "Blog Template",
      status: "failed",
      environment: "preview",
      createdAt: "2024-01-15T09:45:00Z",
      duration: "45s",
      commit: "ghi789b",
      author: "mike@example.com"
    },
    {
      id: "4",
      projectName: "Social Media App",
      status: "pending",
      environment: "production",
      createdAt: "2024-01-15T12:00:00Z",
      commit: "jkl012c",
      author: "anna@example.com"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />;
      case "deploying":
        return <Clock className="h-4 w-4 text-yellow-500 animate-spin" />;
      case "pending":
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "green";
      case "failed":
        return "red";
      case "deploying":
        return "yellow";
      case "pending":
        return "gray";
      default:
        return "gray";
    }
  };

  const getEnvironmentColor = (environment: string) => {
    switch (environment) {
      case "production":
        return "green";
      case "staging":
        return "yellow";
      case "preview":
        return "blue";
      default:
        return "gray";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-deployments-title">
          Deployments
        </h1>
        <p className="text-lg text-green-100" data-testid="text-deployments-description">
          Deploy and manage your open source projects
        </p>
      </div>

      {/* OSS Notice */}
      <Alert className="border-blue-500 bg-blue-500/10">
        <Info className="h-4 w-4 text-blue-500" />
        <AlertDescription className="text-blue-100">
          <strong>OSS+ Note:</strong> Deployment functionality is disabled in the open source version. 
          This page demonstrates the interface design for deployment management.
        </AlertDescription>
      </Alert>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Deployments</p>
                <p className="text-2xl font-bold text-white" data-testid="stat-total-deployments">24</p>
              </div>
              <Rocket className="h-6 w-6 text-indigo-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Successful</p>
                <p className="text-2xl font-bold text-green-500" data-testid="stat-successful-deployments">18</p>
              </div>
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">In Progress</p>
                <p className="text-2xl font-bold text-yellow-500" data-testid="stat-pending-deployments">2</p>
              </div>
              <Clock className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-slate-800 border-slate-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Failed</p>
                <p className="text-2xl font-bold text-red-500" data-testid="stat-failed-deployments">4</p>
              </div>
              <XCircle className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deployments List */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-white">Recent Deployments</CardTitle>
              <CardDescription className="text-slate-400">
                Deployment history and status for your projects
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" disabled data-testid="button-deploy-settings">
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
              <Link href="/project-ideas">
                <Button data-testid="button-new-deployment">
                  <Rocket className="mr-2 h-4 w-4" />
                  New Deployment
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {deployments.map((deployment) => (
            <div key={deployment.id} className="bg-slate-700 rounded-lg p-4 space-y-3" data-testid={`deployment-${deployment.id}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(deployment.status)}
                  <div>
                    <h3 className="font-medium text-white">{deployment.projectName}</h3>
                    <p className="text-sm text-slate-400">by {deployment.author}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className={`border-${getEnvironmentColor(deployment.environment)}-500 text-${getEnvironmentColor(deployment.environment)}-500`}>
                    {deployment.environment}
                  </Badge>
                  <Badge variant="outline" className={`border-${getStatusColor(deployment.status)}-500 text-${getStatusColor(deployment.status)}-500`}>
                    {deployment.status}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-slate-400">
                <div className="flex items-center space-x-4">
                  <span>Commit: {deployment.commit}</span>
                  <span>{formatDate(deployment.createdAt)}</span>
                  {deployment.duration && <span>Duration: {deployment.duration}</span>}
                </div>
                
                <div className="flex space-x-2">
                  {deployment.url && (
                    <Button size="sm" variant="outline" asChild data-testid={`button-visit-${deployment.id}`}>
                      <a href={deployment.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  )}
                  <Button size="sm" variant="outline" disabled data-testid={`button-logs-${deployment.id}`}>
                    View Logs
                  </Button>
                  {deployment.status === "failed" && (
                    <Button size="sm" variant="outline" disabled data-testid={`button-redeploy-${deployment.id}`}>
                      Redeploy
                    </Button>
                  )}
                </div>
              </div>

              {deployment.url && deployment.status === "success" && (
                <>
                  <Separator className="bg-slate-600" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Live URL:</span>
                    <a 
                      href={deployment.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center"
                      data-testid={`link-deployment-url-${deployment.id}`}
                    >
                      {deployment.url}
                      <ExternalLink className="ml-1 h-3 w-3" />
                    </a>
                  </div>
                </>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Deployment Guides */}
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Deployment Guides</CardTitle>
          <CardDescription className="text-slate-400">
            Learn how to deploy your projects with different platforms
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">▲</span>
                </div>
                <h3 className="font-medium text-white">Vercel</h3>
              </div>
              <p className="text-sm text-slate-400 mb-3">Deploy React, Next.js, and static sites</p>
              <Button size="sm" variant="outline" disabled data-testid="button-vercel-guide">
                View Guide
              </Button>
            </div>

            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">N</span>
                </div>
                <h3 className="font-medium text-white">Netlify</h3>
              </div>
              <p className="text-sm text-slate-400 mb-3">JAMstack deployments with CDN</p>
              <Button size="sm" variant="outline" disabled data-testid="button-netlify-guide">
                View Guide
              </Button>
            </div>

            <div className="bg-slate-700 rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center">
                  <Github className="h-4 w-4 text-white" />
                </div>
                <h3 className="font-medium text-white">GitHub Pages</h3>
              </div>
              <p className="text-sm text-slate-400 mb-3">Free hosting for open source projects</p>
              <Button size="sm" variant="outline" disabled data-testid="button-github-pages-guide">
                View Guide
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}