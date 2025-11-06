import type { Express } from "express";
import { createServer, type Server } from "http";
import { renderTemplate } from "./lib/handlebarsRenderer";
import { exportToPDF, exportToHTML, exportToDOCX } from "./lib/exporters";
import { polishTemplate } from "./lib/templatePolisher";
import multer from "multer";
import fs from "fs/promises";
import path from "path";

const upload = multer({ storage: multer.memoryStorage() });

// Note: This is a simplified implementation
// In a real production app, you'd use Firebase Admin SDK server-side
// For this MVP, we're using client-side Firestore directly in the frontend
// and server routes mainly for export functionality

export async function registerRoutes(app: Express): Promise<Server> {
  // Profile routes (handled by client-side Firestore)
  app.get("/api/profile/:userId", async (req, res) => {
    try {
      res.json({
        userId: req.params.userId,
        basics: {
          firstName: "",
          lastName: "",
          headline: "",
          summary: "",
          location: "",
          links: [],
        },
        contact: {
          email: "",
          phone: "",
        },
        skills: [],
        experience: [],
        projects: [],
        education: [],
        updatedAt: new Date().toISOString(),
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  app.put("/api/profile/:userId", async (req, res) => {
    try {
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to save profile" });
    }
  });

  // Get system templates with content from files
  app.get("/api/templates/system", async (req, res) => {
    try {
      const templates = [
        {
          id: "minimal-pro",
          name: "Minimal Pro",
          type: "hbs",
          tags: ["minimal", "professional", "modern"],
          published: true,
          ownerId: null,
        },
        {
          id: "split-ledger",
          name: "Split Ledger",
          type: "hbs",
          tags: ["creative", "two-column", "modern"],
          published: true,
          ownerId: null,
        },
        {
          id: "timeline",
          name: "Timeline",
          type: "hbs",
          tags: ["chronological", "clean", "professional"],
          published: true,
          ownerId: null,
        },
      ];
      res.json(templates);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });

  // Get template content
  app.get("/api/templates/:templateId/content", async (req, res) => {
    try {
      const templatePath = path.join(
        process.cwd(),
        "server",
        "templates",
        `${req.params.templateId}.hbs`
      );
      const content = await fs.readFile(templatePath, "utf-8");
      res.json({ content });
    } catch (error) {
      res.status(404).json({ error: "Template not found" });
    }
  });

  app.post("/api/templates", async (req, res) => {
    try {
      res.json({ id: "new-template-id", success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to create template" });
    }
  });

  app.put("/api/templates/:templateId", async (req, res) => {
    try {
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to update template" });
    }
  });

  app.delete("/api/templates/:templateId", async (req, res) => {
    try {
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete template" });
    }
  });

  // Template upload and polish
  app.post("/api/templates/upload", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const fileContent = req.file.buffer.toString("utf-8");
      const polished = polishTemplate(fileContent);

      res.json({
        html: polished.html,
        css: polished.css,
        normalized: polished.normalized,
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to process upload" });
    }
  });

  app.post("/api/templates/polish", async (req, res) => {
    try {
      const { html } = req.body;
      const polished = polishTemplate(html);
      res.json(polished);
    } catch (error) {
      res.status(500).json({ error: "Failed to polish template" });
    }
  });

  // Export routes
  app.post("/api/export/pdf", async (req, res) => {
    try {
      const { templateContent, profile } = req.body;
      const html = renderTemplate(templateContent, profile);
      const pdf = await exportToPDF(html);

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", 'attachment; filename="resume.pdf"');
      res.send(pdf);
    } catch (error) {
      console.error("PDF export error:", error);
      res.status(500).json({ error: "Failed to export PDF" });
    }
  });

  app.post("/api/export/docx", async (req, res) => {
    try {
      const { profile } = req.body;
      const docx = await exportToDOCX(profile);

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      );
      res.setHeader("Content-Disposition", 'attachment; filename="resume.docx"');
      res.send(docx);
    } catch (error) {
      console.error("DOCX export error:", error);
      res.status(500).json({ error: "Failed to export DOCX" });
    }
  });

  app.post("/api/export/html", async (req, res) => {
    try {
      const { templateContent, profile } = req.body;
      const html = renderTemplate(templateContent, profile);

      res.setHeader("Content-Type", "text/html");
      res.setHeader("Content-Disposition", 'attachment; filename="resume.html"');
      res.send(html);
    } catch (error) {
      console.error("HTML export error:", error);
      res.status(500).json({ error: "Failed to export HTML" });
    }
  });

  // Render job status
  app.get("/api/render-jobs/:jobId", async (req, res) => {
    try {
      // TODO: Fetch from Firestore
      res.json({
        id: req.params.jobId,
        status: "completed",
        resultUrl: "/downloads/resume.pdf",
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch render job" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
