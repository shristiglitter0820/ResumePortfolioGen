import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Templates from "@/pages/Templates";
import MyTemplates from "@/pages/MyTemplates";
import TemplateEditor from "@/pages/TemplateEditor";
import ProfileEdit from "@/pages/ProfileEdit";
import Builder from "@/pages/Builder";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/templates" component={Templates} />
      
      <Route path="/dashboard">
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </Route>
      
      <Route path="/profile/edit">
        <ProtectedRoute>
          <ProfileEdit />
        </ProtectedRoute>
      </Route>
      
      <Route path="/builder">
        <ProtectedRoute>
          <Builder />
        </ProtectedRoute>
      </Route>
      
      <Route path="/templates/my">
        <ProtectedRoute>
          <MyTemplates />
        </ProtectedRoute>
      </Route>
      
      <Route path="/templates/new">
        <ProtectedRoute>
          <TemplateEditor />
        </ProtectedRoute>
      </Route>
      
      <Route path="/settings">
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
