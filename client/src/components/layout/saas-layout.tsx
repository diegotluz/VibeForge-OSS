import { useLocation } from "wouter";
import { SaaSHeader } from "@/components/layout/saas-header";

interface SaaSLayoutProps {
  children: React.ReactNode;
}

export function SaaSLayout({ children }: SaaSLayoutProps) {
  const [location] = useLocation();
  
  // Page configurations
  const pageConfig = {
    "/": {
      title: "Dashboard",
      subtitle: "Overview of your open source projects and activity",
      showActions: false
    },
    "/project-ideas": {
      title: "Project Ideas",
      subtitle: "Manage and organize your SaaS project concepts",
      showActions: true
    },
    "/templates": {
      title: "Templates",
      subtitle: "Browse and use proven project templates",
      showActions: false
    },
    "/deployments": {
      title: "Deployments",
      subtitle: "Manage your project deployments and hosting",
      showActions: false
    },
    "/analytics": {
      title: "Analytics",
      subtitle: "Track usage and performance metrics",
      showActions: false
    }
  };

  const config = pageConfig[location as keyof typeof pageConfig] || {
    title: "VibeForge OSS+",
    subtitle: "Open source SaaS platform",
    showActions: false
  };

  return (
    <>
      <SaaSHeader 
        title={config.title}
        subtitle={config.subtitle}
        showActions={config.showActions}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {children}
        </div>
      </main>
    </>
  );
}