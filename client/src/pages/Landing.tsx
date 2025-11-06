import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { FileText, Wand2, Download, Sparkles, Layout, Code } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6" />
            <span className="text-lg font-semibold tracking-tight">Resume Generator</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" data-testid="button-login">Sign In</Button>
            </Link>
            <Link href="/login">
              <Button data-testid="button-get-started">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight">
              Generate a beautiful resume
              <span className="block text-muted-foreground mt-2">in minutes</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create stunning, professional resumes with our intuitive builder. Choose from expertly designed templates or upload your own.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <Link href="/login">
                <Button size="lg" className="h-12 px-8 text-base" data-testid="button-hero-start">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/templates">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base" data-testid="button-browse-templates">
                  Browse Templates
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold tracking-tight mb-4">
              Everything you need to stand out
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional tools to create, customize, and export your perfect resume
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-border/50" data-testid="card-feature-templates">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Layout className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Beautiful Templates</h3>
                <p className="text-muted-foreground">
                  Choose from professionally designed templates that make your experience shine. Each template is crafted for impact.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="card-feature-editor">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Wand2 className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Intuitive Builder</h3>
                <p className="text-muted-foreground">
                  Live preview as you type. See your resume come to life with our real-time editor and smart formatting.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="card-feature-export">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Download className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Multiple Formats</h3>
                <p className="text-muted-foreground">
                  Export as PDF, DOCX, or HTML. Your resume, your format. Download and share anywhere instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="card-feature-custom">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <Code className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Custom Templates</h3>
                <p className="text-muted-foreground">
                  Create your own templates or upload existing ones. Full customization with our template editor.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="card-feature-polish">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Auto-Polish</h3>
                <p className="text-muted-foreground">
                  Upload any HTML resume and we'll automatically normalize and enhance it with smart formatting.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50" data-testid="card-feature-cloud">
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Cloud Storage</h3>
                <p className="text-muted-foreground">
                  Your data is securely stored in the cloud. Access your resumes from anywhere, anytime.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-semibold tracking-tight mb-4">
            Ready to create your perfect resume?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of professionals who trust Resume Generator
          </p>
          <Link href="/login">
            <Button size="lg" className="h-12 px-8 text-base" data-testid="button-cta-start">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              <span className="font-semibold">Resume Generator</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Resume Generator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
