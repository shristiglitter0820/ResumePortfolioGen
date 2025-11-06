import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { FileText, Download, FileDown, FileCode } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Builder() {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState("minimal-pro");
  const [exporting, setExporting] = useState(false);

  const handleExport = async (format: "pdf" | "docx" | "html") => {
    setExporting(true);
    try {
      // TODO: Call export API
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast({
        title: "Export successful!",
        description: `Your resume has been exported as ${format.toUpperCase()}`,
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your resume",
        variant: "destructive",
      });
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Bar */}
      <div className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="h-16 px-6 flex items-center justify-between">
          <Link href="/dashboard">
            <div className="flex items-center gap-2 cursor-pointer">
              <FileText className="w-6 h-6" />
              <span className="text-lg font-semibold tracking-tight">Resume Builder</span>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => handleExport("pdf")}
              disabled={exporting}
              data-testid="button-export-pdf"
            >
              <FileDown className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button
              variant="outline"
              onClick={() => handleExport("docx")}
              disabled={exporting}
              data-testid="button-export-docx"
            >
              <FileDown className="w-4 h-4 mr-2" />
              DOCX
            </Button>
            <Button
              variant="outline"
              onClick={() => handleExport("html")}
              disabled={exporting}
              data-testid="button-export-html"
            >
              <FileCode className="w-4 h-4 mr-2" />
              HTML
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Profile Data */}
        <div className="w-80 border-r border-border/40 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Profile Data</h3>
              <Tabs defaultValue="basics">
                <TabsList className="grid grid-cols-2 w-full">
                  <TabsTrigger value="basics" data-testid="builder-tab-basics">Basics</TabsTrigger>
                  <TabsTrigger value="more" data-testid="builder-tab-more">More</TabsTrigger>
                </TabsList>
                <TabsContent value="basics" className="space-y-4 mt-4">
                  <Card className="border-border/50">
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">
                        Edit your profile to see changes in the preview
                      </p>
                      <Link href="/profile/edit">
                        <Button variant="outline" className="w-full mt-4" data-testid="button-edit-profile">
                          Edit Profile
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="more" className="space-y-4 mt-4">
                  <Card className="border-border/50">
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground">
                        Additional sections available in profile editor
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        {/* Center - Live Preview */}
        <div className="flex-1 overflow-y-auto bg-muted/30 p-12">
          <div className="max-w-4xl mx-auto">
            <Card className="min-h-[11in] bg-white shadow-xl" data-testid="preview-container">
              <CardContent className="p-16">
                <div className="space-y-8">
                  <div className="border-b pb-6">
                    <h1 className="text-4xl font-bold text-gray-900">John Doe</h1>
                    <p className="text-xl text-gray-600 mt-2">Senior Software Engineer</p>
                    <div className="flex gap-4 mt-4 text-sm text-gray-600">
                      <span>john@example.com</span>
                      <span>•</span>
                      <span>+1 (555) 123-4567</span>
                      <span>•</span>
                      <span>San Francisco, CA</span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Summary</h2>
                    <p className="text-gray-700">
                      Experienced software engineer with a passion for building scalable applications.
                      Fill in your profile to see your information here.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Experience</h2>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">Software Engineer</h3>
                            <p className="text-gray-600">Tech Company</p>
                          </div>
                          <p className="text-sm text-gray-500">2020 - Present</p>
                        </div>
                        <ul className="mt-2 space-y-1 text-gray-700">
                          <li>• Built and maintained production applications</li>
                          <li>• Collaborated with cross-functional teams</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-2">
                      {["React", "TypeScript", "Node.js", "Python"].map(skill => (
                        <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Education</h2>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Bachelor of Science</h3>
                      <p className="text-gray-600">University Name</p>
                      <p className="text-sm text-gray-500">2016 - 2020</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Sidebar - Template Selection */}
        <div className="w-80 border-l border-border/40 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Template</h3>
              <div className="space-y-4">
                {["minimal-pro", "split-ledger", "timeline"].map(template => (
                  <Card
                    key={template}
                    className={`cursor-pointer border-2 transition-colors ${
                      selectedTemplate === template
                        ? "border-primary"
                        : "border-border/50 hover:border-border"
                    }`}
                    onClick={() => setSelectedTemplate(template)}
                    data-testid={`template-option-${template}`}
                  >
                    <CardContent className="p-4">
                      <div className="aspect-[3/4] bg-muted rounded-lg flex items-center justify-center mb-3">
                        <FileText className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="font-medium text-sm text-center capitalize">
                        {template.replace("-", " ")}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Link href="/templates">
                <Button variant="outline" className="w-full mt-4" data-testid="button-browse-more">
                  Browse More Templates
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
