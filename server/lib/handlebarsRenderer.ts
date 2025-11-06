import Handlebars from "handlebars";
import type { Profile } from "@shared/schema";

// Register Handlebars helpers
Handlebars.registerHelper("formatDate", function (date: string) {
  if (!date) return "";
  return new Date(date).toLocaleDateString();
});

Handlebars.registerHelper("uppercase", function (str: string) {
  return str ? str.toUpperCase() : "";
});

Handlebars.registerHelper("join", function (array: string[], separator: string) {
  return array ? array.join(separator || ", ") : "";
});

export function renderTemplate(templateContent: string, profile: Profile): string {
  try {
    const template = Handlebars.compile(templateContent);
    return template(profile);
  } catch (error) {
    console.error("Template rendering error:", error);
    throw new Error("Failed to render template");
  }
}
