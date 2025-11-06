import DOMPurify from "dompurify";
import { JSDOM } from "jsdom";

const window = new JSDOM('').window;
const purify = DOMPurify(window as any);

interface PolishResult {
  html: string;
  css: string;
  normalized: boolean;
}

export function polishTemplate(htmlContent: string): PolishResult {
  try {
    // Sanitize HTML
    const clean = purify.sanitize(htmlContent);
    
    // Parse HTML
    const dom = new JSDOM(clean);
    const doc = dom.window.document;
    
    // Extract styles
    const styles = doc.querySelectorAll('style');
    let extractedCSS = '';
    styles.forEach(style => {
      extractedCSS += style.textContent + '\n';
      style.remove();
    });
    
    // Remove inline styles (optional, based on configuration)
    const elementsWithStyle = doc.querySelectorAll('[style]');
    elementsWithStyle.forEach(el => {
      el.removeAttribute('style');
    });
    
    // Basic placeholder detection and replacement
    const bodyHTML = doc.body.innerHTML;
    let normalizedHTML = bodyHTML;
    
    // Replace common patterns with Handlebars tokens
    const replacements = [
      { pattern: /\b(First\s*Name|firstname)\b/gi, token: '{{basics.firstName}}' },
      { pattern: /\b(Last\s*Name|lastname)\b/gi, token: '{{basics.lastName}}' },
      { pattern: /\b(Email|E-mail)\b/gi, token: '{{contact.email}}' },
      { pattern: /\b(Phone|Tel|Telephone)\b/gi, token: '{{contact.phone}}' },
    ];
    
    replacements.forEach(({ pattern, token }) => {
      normalizedHTML = normalizedHTML.replace(pattern, token);
    });
    
    return {
      html: normalizedHTML,
      css: extractedCSS,
      normalized: true,
    };
  } catch (error) {
    console.error("Template polishing error:", error);
    return {
      html: htmlContent,
      css: '',
      normalized: false,
    };
  }
}
