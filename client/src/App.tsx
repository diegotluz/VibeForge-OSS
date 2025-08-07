import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import ProjectIdeas from "@/pages/project-ideas";
import Templates from "@/pages/templates";
import Deployments from "@/pages/deployments";
import Analytics from "@/pages/analytics";
import NotFound from "@/pages/not-found";
import { Sidebar } from "@/components/layout/sidebar";
import { SaaSLayout } from "@/components/layout/saas-layout";

function Router() {
  return (
    <div className="min-h-screen flex bg-slate-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Switch>
          <Route path="/" component={() => <SaaSLayout><Dashboard /></SaaSLayout>} />
          <Route path="/project-ideas" component={() => <SaaSLayout><ProjectIdeas /></SaaSLayout>} />
          <Route path="/templates" component={() => <SaaSLayout><Templates /></SaaSLayout>} />
          <Route path="/deployments" component={() => <SaaSLayout><Deployments /></SaaSLayout>} />
          <Route path="/analytics" component={() => <SaaSLayout><Analytics /></SaaSLayout>} />
          <Route component={() => <SaaSLayout><NotFound /></SaaSLayout>} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
