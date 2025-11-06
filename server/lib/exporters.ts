import puppeteer from "puppeteer";
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import type { Profile } from "@shared/schema";

export async function exportToPDF(html: string): Promise<Buffer> {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
    
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    const pdf = await page.pdf({
      format: 'A4',
      margin: {
        top: '0.5in',
        right: '0.5in',
        bottom: '0.5in',
        left: '0.5in',
      },
      printBackground: true,
    });
    
    return Buffer.from(pdf);
  } catch (error) {
    console.error("PDF export error:", error);
    throw new Error("Failed to generate PDF");
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

export async function exportToHTML(html: string): Promise<string> {
  return html;
}

export async function exportToDOCX(profile: Profile): Promise<Buffer> {
  try {
    const children: any[] = [];
    
    // Add name
    children.push(
      new Paragraph({
        text: `${profile.basics.firstName} ${profile.basics.lastName}`,
        heading: HeadingLevel.HEADING_1,
      })
    );
    
    // Add headline
    if (profile.basics.headline) {
      children.push(
        new Paragraph({
          text: profile.basics.headline,
          heading: HeadingLevel.HEADING_2,
        })
      );
    }
    
    // Add contact
    children.push(
      new Paragraph({
        children: [
          new TextRun(`${profile.contact.email} | ${profile.contact.phone || ''}`),
        ],
      })
    );
    
    // Add summary
    if (profile.basics.summary) {
      children.push(
        new Paragraph({
          text: "Summary",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: profile.basics.summary,
        })
      );
    }
    
    // Add experience
    if (profile.experience.length > 0) {
      children.push(
        new Paragraph({
          text: "Experience",
          heading: HeadingLevel.HEADING_2,
        })
      );
      
      profile.experience.forEach(exp => {
        children.push(
          new Paragraph({
            text: `${exp.role} at ${exp.company}`,
            heading: HeadingLevel.HEADING_3,
          }),
          new Paragraph({
            text: `${exp.startDate} - ${exp.endDate || 'Present'}`,
          })
        );
        
        if (exp.bullets && exp.bullets.length > 0) {
          exp.bullets.forEach(bullet => {
            children.push(
              new Paragraph({
                text: `• ${bullet}`,
              })
            );
          });
        }
      });
    }
    
    // Add skills
    if (profile.skills.length > 0) {
      children.push(
        new Paragraph({
          text: "Skills",
          heading: HeadingLevel.HEADING_2,
        }),
        new Paragraph({
          text: profile.skills.join(", "),
        })
    );
    }
    
    const doc = new Document({
      sections: [{
        properties: {},
        children,
      }],
    });
    
    const buffer = await Packer.toBuffer(doc);
    return buffer;
  } catch (error) {
    console.error("DOCX export error:", error);
    throw new Error("Failed to generate DOCX");
  }
}
