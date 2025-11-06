import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { FileText, Plus, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { nanoid } from "nanoid";

export default function ProfileEdit() {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  // Basics
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [headline, setHeadline] = useState("");
  const [summary, setSummary] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Skills
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");

  // Experience
  const [experience, setExperience] = useState<any[]>([]);

  // Projects
  const [projects, setProjects] = useState<any[]>([]);

  // Education
  const [education, setEducation] = useState<any[]>([]);

  const addSkill = () => {
    if (newSkill.trim()) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addExperience = () => {
    setExperience([...experience, {
      id: nanoid(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      bullets: [""]
    }]);
  };

  const removeExperience = (id: string) => {
    setExperience(experience.filter(exp => exp.id !== id));
  };

  const addProject = () => {
    setProjects([...projects, {
      id: nanoid(),
      name: "",
      description: "",
      tech: [],
      link: ""
    }]);
  };

  const removeProject = (id: string) => {
    setProjects(projects.filter(proj => proj.id !== id));
  };

  const addEducation = () => {
    setEducation([...education, {
      id: nanoid(),
      school: "",
      degree: "",
      startDate: "",
      endDate: "",
      details: ""
    }]);
  };

  const removeEducation = (id: string) => {
    setEducation(education.filter(edu => edu.id !== id));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // TODO: Save to Firebase
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast({
        title: "Profile saved!",
        description: "Your changes have been saved successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save profile",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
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
            <span className="text-sm text-muted-foreground hidden sm:block">Auto-save enabled</span>
            <Button onClick={handleSave} disabled={saving} data-testid="button-save">
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold tracking-tight mb-2">Edit Profile</h1>
          <p className="text-lg text-muted-foreground">
            Fill in your details to create a professional resume
          </p>
        </div>

        <Tabs defaultValue="basics" className="space-y-6">
          <TabsList className="grid grid-cols-5 w-full">
            <TabsTrigger value="basics" data-testid="tab-basics">Basics</TabsTrigger>
            <TabsTrigger value="experience" data-testid="tab-experience">Experience</TabsTrigger>
            <TabsTrigger value="projects" data-testid="tab-projects">Projects</TabsTrigger>
            <TabsTrigger value="skills" data-testid="tab-skills">Skills</TabsTrigger>
            <TabsTrigger value="education" data-testid="tab-education">Education</TabsTrigger>
          </TabsList>

          <TabsContent value="basics">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Your personal details and contact information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="John"
                      data-testid="input-firstname"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Doe"
                      data-testid="input-lastname"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="headline">Headline</Label>
                  <Input
                    id="headline"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="Senior Software Engineer"
                    data-testid="input-headline"
                    className="h-12"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="summary">Summary</Label>
                  <Textarea
                    id="summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Brief professional summary..."
                    rows={4}
                    data-testid="input-summary"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      data-testid="input-email"
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      data-testid="input-phone"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="San Francisco, CA"
                    data-testid="input-location"
                    className="h-12"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experience">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Work Experience</CardTitle>
                    <CardDescription>Your professional work history</CardDescription>
                  </div>
                  <Button onClick={addExperience} data-testid="button-add-experience">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {experience.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No experience added yet. Click "Add Experience" to get started.
                  </div>
                ) : (
                  experience.map((exp, index) => (
                    <Card key={exp.id} className="border-border/50">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold">Experience {index + 1}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeExperience(exp.id)}
                            data-testid={`button-remove-experience-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input placeholder="Company" className="h-12" data-testid={`input-company-${index}`} />
                          <Input placeholder="Role" className="h-12" data-testid={`input-role-${index}`} />
                          <Input placeholder="Start Date" className="h-12" data-testid={`input-start-${index}`} />
                          <Input placeholder="End Date (or Present)" className="h-12" data-testid={`input-end-${index}`} />
                        </div>
                        <Textarea placeholder="Key achievements..." rows={3} data-testid={`input-bullets-${index}`} />
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Projects</CardTitle>
                    <CardDescription>Showcase your best work</CardDescription>
                  </div>
                  <Button onClick={addProject} data-testid="button-add-project">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Project
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {projects.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No projects added yet. Click "Add Project" to get started.
                  </div>
                ) : (
                  projects.map((proj, index) => (
                    <Card key={proj.id} className="border-border/50">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold">Project {index + 1}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeProject(proj.id)}
                            data-testid={`button-remove-project-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <Input placeholder="Project Name" className="h-12" data-testid={`input-project-name-${index}`} />
                        <Textarea placeholder="Description..." rows={3} data-testid={`input-project-desc-${index}`} />
                        <Input placeholder="Technologies (comma-separated)" className="h-12" data-testid={`input-project-tech-${index}`} />
                        <Input placeholder="Project Link (optional)" className="h-12" data-testid={`input-project-link-${index}`} />
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills">
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>Add your technical and soft skills</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add a skill..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                    className="h-12"
                    data-testid="input-new-skill"
                  />
                  <Button onClick={addSkill} data-testid="button-add-skill">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg"
                        data-testid={`skill-${index}`}
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => removeSkill(index)}
                          className="text-muted-foreground hover:text-foreground"
                          data-testid={`button-remove-skill-${index}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {skills.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    No skills added yet. Type a skill and press Enter or click Add.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="education">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Education</CardTitle>
                    <CardDescription>Your academic background</CardDescription>
                  </div>
                  <Button onClick={addEducation} data-testid="button-add-education">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {education.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    No education added yet. Click "Add Education" to get started.
                  </div>
                ) : (
                  education.map((edu, index) => (
                    <Card key={edu.id} className="border-border/50">
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold">Education {index + 1}</h4>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeEducation(edu.id)}
                            data-testid={`button-remove-education-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input placeholder="School" className="h-12" data-testid={`input-school-${index}`} />
                          <Input placeholder="Degree" className="h-12" data-testid={`input-degree-${index}`} />
                          <Input placeholder="Start Date" className="h-12" data-testid={`input-edu-start-${index}`} />
                          <Input placeholder="End Date (or Expected)" className="h-12" data-testid={`input-edu-end-${index}`} />
                        </div>
                        <Textarea placeholder="Details (optional)..." rows={2} data-testid={`input-edu-details-${index}`} />
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
