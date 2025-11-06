import { z } from "zod";

// Profile Data Schemas
export const basicsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  headline: z.string().optional(),
  summary: z.string().optional(),
  location: z.string().optional(),
  links: z.array(z.object({
    label: z.string(),
    url: z.string().url()
  })).optional(),
});

export const contactSchema = z.object({
  email: z.string().email(),
  phone: z.string().optional(),
});

export const experienceItemSchema = z.object({
  id: z.string(),
  company: z.string().min(1, "Company is required"),
  role: z.string().min(1, "Role is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  bullets: z.array(z.string()).optional(),
});

export const projectItemSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Project name is required"),
  description: z.string().optional(),
  tech: z.array(z.string()).optional(),
  link: z.string().url().optional().or(z.literal("")),
});

export const educationItemSchema = z.object({
  id: z.string(),
  school: z.string().min(1, "School is required"),
  degree: z.string().min(1, "Degree is required"),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  details: z.string().optional(),
});

export const profileSchema = z.object({
  userId: z.string(),
  basics: basicsSchema,
  contact: contactSchema,
  skills: z.array(z.string()),
  experience: z.array(experienceItemSchema),
  projects: z.array(projectItemSchema),
  education: z.array(educationItemSchema),
  custom: z.record(z.any()).optional(),
  updatedAt: z.string(),
});

// Template Schemas
export const templateSchema = z.object({
  id: z.string(),
  ownerId: z.string().nullable(),
  name: z.string().min(1, "Template name is required"),
  type: z.enum(["html", "hbs", "json-dsl"]),
  previewUrl: z.string().optional(),
  content: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  published: z.boolean(),
  tags: z.array(z.string()),
});

export const insertTemplateSchema = templateSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Render Job Schemas
export const renderJobSchema = z.object({
  id: z.string(),
  userId: z.string(),
  templateId: z.string(),
  profileSnapshot: profileSchema,
  format: z.enum(["pdf", "docx", "html"]),
  status: z.enum(["pending", "processing", "completed", "failed"]),
  resultUrl: z.string().optional(),
  errorMessage: z.string().optional(),
  createdAt: z.string(),
});

// Auth Schemas
export const signInSchema = z.object({
  email: z.string().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signUpSchema = signInSchema.extend({
  displayName: z.string().min(2, "Name must be at least 2 characters"),
});

// Type exports
export type Basics = z.infer<typeof basicsSchema>;
export type Contact = z.infer<typeof contactSchema>;
export type ExperienceItem = z.infer<typeof experienceItemSchema>;
export type ProjectItem = z.infer<typeof projectItemSchema>;
export type EducationItem = z.infer<typeof educationItemSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type Template = z.infer<typeof templateSchema>;
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type RenderJob = z.infer<typeof renderJobSchema>;
export type SignInData = z.infer<typeof signInSchema>;
export type SignUpData = z.infer<typeof signUpSchema>;
