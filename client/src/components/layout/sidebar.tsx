import { Link, useLocation } from "wouter";
import { Home, Lightbulb, Layers, Rocket, BarChart3, Plus, Settings } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Dashboard" },
    { href: "/project-ideas", icon: Lightbulb, label: "Project Ideas", badge: "12" },
    { href: "/templates", icon: Layers, label: "Templates" },
    { href: "/deployments", icon: Rocket, label: "Deployments" },
    { href: "/analytics", icon: BarChart3, label: "Analytics" },
  ];

  const recentProjects = [
    { name: "E-commerce Store", status: "emerald" },
    { name: "Learning Management", status: "amber" },
    { name: "CRM Dashboard", status: "red" },
  ];

  return (
    <div className="w-72 bg-slate-800 border-r border-slate-700 flex flex-col">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-lg font-bold">✨</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">VibeForge</h1>
            <p className="text-xs text-slate-400">OSS+ Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <div className="mb-4">
          <Link href="/project-ideas" data-testid="button-new-project">
            <button className="w-full bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg px-4 py-3 flex items-center space-x-3 transition-colors font-medium">
              <Plus size={16} />
              <span>New Project</span>
            </button>
          </Link>
        </div>

        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}>
                <div
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? "bg-slate-700 text-white"
                      : "hover:bg-slate-700 text-slate-300 hover:text-white"
                  }`}
                >
                  <item.icon size={16} className="text-slate-400" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-slate-600 text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        <div className="pt-4 border-t border-slate-700">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Recent Projects
          </p>
          <div className="space-y-1">
            {recentProjects.map((project, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                data-testid={`recent-project-${index}`}
              >
                <div className={`w-2 h-2 bg-${project.status}-500 rounded-full`}></div>
                <span className="text-sm truncate">{project.name}</span>
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-slate-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">JD</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">John Developer</p>
            <p className="text-xs text-slate-400">john@example.com</p>
          </div>
          <button 
            className="text-slate-400 hover:text-white transition-colors"
            data-testid="button-user-settings"
          >
            <Settings size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
