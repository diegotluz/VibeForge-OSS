import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, Users, Eye, Clock, Download, Info, Filter, Calendar } from "lucide-react";

export default function Analytics() {
  // Mock analytics data - in a real app this would come from an API
  const overviewStats = [
    {
      title: "Total Projects",
      value: "24",
      change: "+12%",
      changeType: "positive",
      icon: BarChart3,
      description: "Projects created this month"
    },
    {
      title: "Active Users",
      value: "1,234",
      change: "+8%",
      changeType: "positive",
      icon: Users,
      description: "Monthly active users"
    },
    {
      title: "Page Views",
      value: "45.2K",
      change: "+23%",
      changeType: "positive",
      icon: Eye,
      description: "Total page views"
    },
    {
      title: "Avg. Session",
      value: "4m 32s",
      change: "-5%",
      changeType: "negative",
      icon: Clock,
      description: "Average session duration"
    }
  ];

  const topProjects = [
    { name: "E-commerce Store", views: 1240, users: 89, status: "live" },
    { name: "SaaS Dashboard", views: 890, users: 67, status: "beta" },
    { name: "Blog Template", views: 650, users: 45, status: "live" },
    { name: "Social Media App", views: 420, users: 32, status: "development" },
    { name: "Learning Management", views: 380, users: 28, status: "live" }
  ];

  const activityData = [
    { date: "2024-01-01", projects: 2, users: 45, views: 230 },
    { date: "2024-01-02", projects: 1, users: 52, views: 280 },
    { date: "2024-01-03", projects: 3, users: 48, views: 320 },
    { date: "2024-01-04", projects: 0, users: 61, views: 290 },
    { date: "2024-01-05", projects: 2, users: 55, views: 410 },
    { date: "2024-01-06", projects: 1, users: 67, views: 380 },
    { date: "2024-01-07", projects: 4, users: 73, views: 450 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2" data-testid="text-analytics-title">
          Analytics Dashboard
        </h1>
        <p className="text-lg text-blue-100" data-testid="text-analytics-description">
          Track usage and performance of your open source projects
        </p>
      </div>

      {/* OSS Notice */}
      <Alert className="border-purple-500 bg-purple-500/10">
        <Info className="h-4 w-4 text-purple-500" />
        <AlertDescription className="text-purple-100">
          <strong>OSS+ Note:</strong> Analytics functionality shows demo data in the open source version. 
          Connect your own analytics service for real data tracking.
        </AlertDescription>
      </Alert>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center space-x-4">
          <Select defaultValue="30d">
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white" data-testid="select-time-range">
              <SelectValue placeholder="Time Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          
          <Select defaultValue="all">
            <SelectTrigger className="w-40 bg-slate-700 border-slate-600 text-white" data-testid="select-project-filter">
              <SelectValue placeholder="All Projects" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="live">Live Only</SelectItem>
              <SelectItem value="beta">Beta Only</SelectItem>
              <SelectItem value="dev">Development</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex space-x-2">
          <Button variant="outline" disabled data-testid="button-export-data">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <Button variant="outline" disabled data-testid="button-configure-analytics">
            <Filter className="mr-2 h-4 w-4" />
            Configure
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat) => (
          <Card key={stat.title} className="bg-slate-800 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-200">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                {stat.value}
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <Badge 
                  variant={stat.changeType === "positive" ? "default" : "destructive"}
                  className="text-xs"
                >
                  {stat.change}
                </Badge>
                <p className="text-xs text-slate-400">{stat.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="projects" data-testid="tab-projects">Projects</TabsTrigger>
          <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
          <TabsTrigger value="traffic" data-testid="tab-traffic">Traffic</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Activity Chart Placeholder */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Activity Trend</CardTitle>
                <CardDescription className="text-slate-400">
                  Daily activity over the last 7 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-slate-700 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400">Chart visualization would appear here</p>
                    <p className="text-sm text-slate-500 mt-2">Connect analytics service for real data</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Projects */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Top Projects</CardTitle>
                <CardDescription className="text-slate-400">
                  Most viewed projects this month
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {topProjects.map((project, index) => (
                  <div key={project.name} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg" data-testid={`top-project-${index}`}>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{project.name}</h4>
                        <p className="text-sm text-slate-400">{project.views} views • {project.users} users</p>
                      </div>
                    </div>
                    <Badge 
                      variant={project.status === "live" ? "default" : project.status === "beta" ? "secondary" : "outline"}
                    >
                      {project.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Project Performance</CardTitle>
              <CardDescription className="text-slate-400">
                Detailed metrics for each project
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProjects.map((project, index) => (
                  <div key={project.name} className="bg-slate-700 rounded-lg p-4" data-testid={`project-metrics-${index}`}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-white">{project.name}</h3>
                      <Badge variant={project.status === "live" ? "default" : project.status === "beta" ? "secondary" : "outline"}>
                        {project.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400">Views</p>
                        <p className="text-white font-medium">{project.views.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Users</p>
                        <p className="text-white font-medium">{project.users}</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Conversion</p>
                        <p className="text-white font-medium">{((project.users / project.views) * 100).toFixed(1)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">User Demographics</CardTitle>
                <CardDescription className="text-slate-400">
                  User distribution and behavior
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-slate-700 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Users className="h-12 w-12 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400">User demographics chart</p>
                    <p className="text-sm text-slate-500 mt-2">Geographic and demographic data</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">User Retention</CardTitle>
                <CardDescription className="text-slate-400">
                  Return visitor patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">New Users</span>
                    <span className="text-white font-medium">68%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Returning Users</span>
                    <span className="text-white font-medium">32%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Weekly Retention</span>
                    <span className="text-white font-medium">24%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Monthly Retention</span>
                    <span className="text-white font-medium">15%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="traffic" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Traffic Sources</CardTitle>
              <CardDescription className="text-slate-400">
                Where your visitors are coming from
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-white">Top Referrers</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Direct</span>
                      <span className="text-white font-medium">45%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">GitHub</span>
                      <span className="text-white font-medium">28%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Google</span>
                      <span className="text-white font-medium">15%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Social Media</span>
                      <span className="text-white font-medium">12%</span>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-medium text-white">Geographic</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">United States</span>
                      <span className="text-white font-medium">35%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Europe</span>
                      <span className="text-white font-medium">30%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Asia</span>
                      <span className="text-white font-medium">25%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-300">Other</span>
                      <span className="text-white font-medium">10%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}