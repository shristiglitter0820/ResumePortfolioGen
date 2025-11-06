import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { FileText, Plus, Upload, Layout, Settings, LogOut } from "lucide-react";

export default function Dashboard() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/dashboard">
            <div className="flex items-center gap-2 cursor-pointer">
              <FileText className="w-6 h-6" />
              <span className="text-lg font-semibold tracking-tight">Resume Generator</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">
              {user?.displayName || user?.email}
            </span>
            <Link href="/settings">
              <Button variant="ghost" size="icon" data-testid="button-settings">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="ghost" size="icon" onClick={handleSignOut} data-testid="button-signout">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-semibold tracking-tight mb-2">
            Welcome back, {user?.displayName?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-lg text-muted-foreground">
            Create and manage your professional resumes
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link href="/profile/edit">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" data-testid="card-edit-profile">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">Edit Profile</CardTitle>
                  <CardDescription>Update your resume details</CardDescription>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Add your experience, skills, education, and projects
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/templates">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" data-testid="card-browse-templates">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">Browse Templates</CardTitle>
                  <CardDescription>Choose from our collection</CardDescription>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Layout className="w-6 h-6 text-accent-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Professional templates designed for impact
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/templates/new">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" data-testid="card-create-template">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">Create Template</CardTitle>
                  <CardDescription>Design your own template</CardDescription>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Plus className="w-6 h-6 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Build custom templates with our editor
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/templates/my">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow" data-testid="card-my-templates">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="space-y-1">
                  <CardTitle className="text-2xl">My Templates</CardTitle>
                  <CardDescription>Manage your templates</CardDescription>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Upload className="w-6 h-6 text-accent-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  View and edit your custom templates
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Builder CTA */}
        <Card className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border-border/50" data-testid="card-builder-cta">
          <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl font-semibold">Ready to build your resume?</h3>
              <p className="text-muted-foreground">
                Use our interactive builder to create your perfect resume with live preview
              </p>
            </div>
            <Link href="/builder">
              <Button size="lg" className="h-12 px-8" data-testid="button-open-builder">
                Open Builder
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
