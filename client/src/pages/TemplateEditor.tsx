import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Link } from "wouter";
import { FileText, Save, Eye, Upload, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TemplateEditor() {
  const { toast } = useToast();
  const [templateName, setTemplateName] = useState("");
  const [templateCode, setTemplateCode] = useState(`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      max-width: 8.5in;
      margin: 0 auto;
      padding: 1in;
    }
    h1 { font-size: 2em; margin-bottom: 0.5em; }
    h2 { font-size: 1.5em; margin-top: 1em; }
    .contact { color: #666; }
  </style>
</head>
<body>
  <h1>{{basics.firstName}} {{basics.lastName}}</h1>
  <div class="contact">
    {{contact.email}} | {{contact.phone}}
  </div>
  
  <h2>Summary</h2>
  <p>{{basics.summary}}</p>
  
  <h2>Experience</h2>
  {{#each experience}}
  <div>
    <strong>{{role}}</strong> at {{company}}
    <div>{{startDate}} - {{endDate}}</div>
  </div>
  {{/each}}
  
  <h2>Skills</h2>
  <p>{{#each skills}}{{this}}{{#unless @last}}, {{/unless}}{{/each}}</p>
</body>
</html>`);
  const [isPublished, setIsPublished] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Template saved!",
        description: "Your template has been saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save template",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePolish = async () => {
    toast({
      title: "Polishing template...",
      description: "Normalizing structure and extracting styles",
    });
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="border-b border-border/40 backdrop-blur-sm bg-background/80">
        <div className="h-16 px-6 flex items-center justify-between">
          <Link href="/templates/my">
            <div className="flex items-center gap-2 cursor-pointer">
              <FileText className="w-6 h-6" />
              <span className="text-lg font-semibold tracking-tight">Template Editor</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Label htmlFor="publish">Published</Label>
              <Switch
                id="publish"
                checked={isPublished}
                onCheckedChange={setIsPublished}
                data-testid="switch-publish"
              />
            </div>
            <Button variant="outline" onClick={handlePolish} data-testid="button-polish">
              <Sparkles className="w-4 h-4 mr-2" />
              Polish
            </Button>
            <Button onClick={handleSave} disabled={saving} data-testid="button-save-template">
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left - Code Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-border/40">
            <Label htmlFor="templateName" className="text-sm font-medium mb-2 block">
              Template Name
            </Label>
            <Input
              id="templateName"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              placeholder="My Custom Template"
              className="h-12"
              data-testid="input-template-name"
            />
          </div>

          <div className="flex-1 overflow-hidden p-6">
            <Textarea
              value={templateCode}
              onChange={(e) => setTemplateCode(e.target.value)}
              className="font-mono text-sm h-full resize-none"
              placeholder="Enter your Handlebars/HTML template..."
              data-testid="textarea-template-code"
            />
          </div>

          <div className="p-6 border-t border-border/40">
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="upload" className="cursor-pointer">
                  <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-border transition-colors">
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Upload HTML/HBS file to polish
                    </p>
                    <input
                      id="upload"
                      type="file"
                      accept=".html,.hbs"
                      className="hidden"
                      data-testid="input-upload-file"
                    />
                  </div>
                </Label>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Preview */}
        <div className="w-1/2 border-l border-border/40 overflow-y-auto bg-muted/30 p-12">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white shadow-xl" data-testid="template-preview">
              <CardContent className="p-16">
                <div className="space-y-8">
                  <div className="border-b pb-6">
                    <h1 className="text-4xl font-bold text-gray-900">Jane Smith</h1>
                    <div className="text-gray-600 mt-2">
                      jane@example.com | +1 (555) 987-6543
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Summary</h2>
                    <p className="text-gray-700">
                      This is a preview with sample data. Your template tokens will be replaced
                      with actual user data when rendering.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Experience</h2>
                    <div className="space-y-4">
                      <div>
                        <strong className="text-gray-900">Senior Engineer</strong> at Tech Corp
                        <div className="text-gray-600">2020 - Present</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Skills</h2>
                    <p className="text-gray-700">React, TypeScript, Node.js, Python</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
