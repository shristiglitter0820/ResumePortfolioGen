# Resume/Portfolio Generator SaaS - Design Guidelines

## Design Approach
**Reference-Based: Apple Ecosystem**
Primary inspiration from Apple's design language - macOS applications, iCloud.com, and Apple.com. Focus on generous whitespace, clarity, restrained elegance, and precision.

**Core Principles:**
- Maximum breathing room between elements
- Hierarchy through size and weight, not decoration
- Restrained use of visual effects
- Clean, functional layouts that prioritize content
- Subtle depth through shadows and layering

---

## Typography System

**Font Stack:** System fonts (SF Pro Display aesthetic)
- `font-sans` from Tailwind's default stack

**Hierarchy:**
- Hero Headlines: text-5xl to text-6xl, font-semibold, tracking-tight
- Page Titles: text-4xl, font-semibold
- Section Headers: text-2xl, font-semibold
- Subsections: text-lg, font-medium
- Body Text: text-base, font-normal
- Supporting/Meta Text: text-sm, text-zinc-500
- Captions: text-xs, text-zinc-400

**Letter Spacing:** Use `tracking-tight` for large headings, default for body

---

## Layout & Spacing System

**Container Strategy:**
- Max-width containers: `max-w-7xl mx-auto px-6 lg:px-8`
- Content-focused areas: `max-w-4xl`
- Form areas: `max-w-2xl`

**Spacing Primitives (Tailwind units):**
- Micro spacing: 2, 3, 4 (gaps, small padding)
- Component spacing: 6, 8 (card padding, element margins)
- Section spacing: 12, 16, 20, 24 (vertical rhythm)
- Major sections: 32 (desktop section padding)

**Grid Systems:**
- Template gallery: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Dashboard cards: `grid-cols-1 md:grid-cols-2 gap-6`
- Profile form: Single column `max-w-2xl`

---

## Component Library

**Cards:**
- Border: `border border-zinc-200`
- Radius: `rounded-2xl`
- Shadow: `shadow-[0_1px_3px_rgba(0,0,0,0.08)]`
- Padding: `p-6` or `p-8` for larger cards
- Hover: `hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-shadow duration-200`

**Buttons:**
- Primary: Large radius `rounded-xl`, generous padding `px-6 py-3`, font-medium
- Secondary: Same radius, border style
- Icon buttons: `rounded-lg p-2`

**Form Inputs:**
- Height: `h-12`
- Radius: `rounded-xl`
- Border: `border border-zinc-300`
- Focus: Prominent focus ring
- Padding: `px-4`

**Navigation:**
- Top nav: Full-width, backdrop blur, subtle bottom border
- Height: `h-16`
- Logo left, actions right, generous horizontal padding

**Dialogs/Modals:**
- Maximum radius: `rounded-3xl`
- Generous padding: `p-8`
- Overlay: Blurred backdrop

---

## Page-Specific Guidelines

**Landing Page (/):**
- Hero section: 80vh height with centered content
- Large headline (text-6xl), concise subheadline (text-xl text-zinc-600)
- Single prominent CTA button
- Features section: 3-column grid with icon + title + description cards
- Template showcase: Carousel or grid showing 3 starter templates with previews
- Social proof section: Simple stats or testimonial cards
- Footer: Minimal, centered links

**Dashboard (/dashboard):**
- Top stats row: 3-4 metric cards (recent renders, templates saved, etc.)
- Quick actions grid: Large, prominent action cards (2x2 grid on desktop)
  - "Edit Profile" with icon
  - "Browse Templates" with preview
  - "Create New Template" with plus icon
  - "Recent Exports" with document icon
- Recent activity list: Clean table or card list

**Builder (/builder):**
- Three-panel layout (desktop):
  - Left sidebar (320px): Tabbed navigation (Basics, Experience, Skills, etc.) with collapsible sections
  - Center (flexible): Live preview with toolbar above (zoom controls, device preview toggles)
  - Right sidebar (280px): Template selector with thumbnails, style adjustments
- Mobile: Full-width tabs, preview on separate tab
- Fixed action bar at bottom: Export buttons (PDF/DOCX/HTML) with icon indicators

**Template Gallery (/templates):**
- Filters/search bar at top: Search input + tag chips
- Masonry or equal-height grid layout
- Each template card:
  - Large preview thumbnail (16:9 aspect ratio)
  - Template name (text-lg font-medium)
  - Creator badge (system vs. user)
  - Action buttons: Preview, Use, Clone (icon buttons)

**Template Editor (/templates/new):**
- Split view: Code editor (Monaco) left, live preview right (50/50 on desktop)
- Top toolbar: Save, Publish toggle, Asset manager button, Polish button
- Asset upload area: Drag-drop zone with file list below
- Preview controls: Refresh, sample data selector

**Profile Edit (/profile/edit):**
- Multi-step wizard with progress indicator at top
- Single-column form, generous spacing between field groups
- Section cards with clear headers
- Auto-save indicator (subtle, top-right corner)
- Array fields (experience, projects): Add/remove with smooth animations

---

## Motion & Interaction

**Principles:** Minimal, purposeful animation
- Card hover: Scale 1.01 with shadow increase
- Page transitions: Fade in only (200ms)
- Modal entry: Subtle scale from 0.95 to 1.0 with fade
- Form validation: Shake on error (brief)
- Loading states: Skeleton screens, not spinners
- NO complex scroll-triggered animations

---

## Images

**Hero Section (Landing):**
- Large background image showing a polished resume/portfolio on a clean desk setup with MacBook
- Subtle gradient overlay to ensure text readability
- Image style: Professional, minimal, Apple product photography aesthetic

**Template Previews:**
- High-fidelity screenshots of each template (full page view)
- Clean borders/shadows to lift them off the page
- Consistent aspect ratio across all previews

**Dashboard Empty States:**
- Simple illustration or icon when no templates/renders exist
- Friendly, minimal SVG illustrations

**Template Gallery Thumbnails:**
- Auto-generated previews from template rendering
- Cached in Firebase Storage
- 400x600px minimum resolution

**Profile Editor:**
- Optional: User can upload profile photo (circular crop, 120px diameter)
- Displayed in header area when editing basics

---

## Specific Component Patterns

**Export Dialog:**
- Large modal with format selection cards (PDF/DOCX/HTML)
- Each format: Icon, description, file size estimate
- Download progress bar when generating
- Success state with download button

**Template Upload/Polish:**
- Drag-drop zone: Large dashed border, centered icon and text
- Processing indicator: Step-by-step progress (Parse → Extract → Normalize → Save)
- Preview comparison: Before/after side-by-side

**Authentication Forms:**
- Centered card on page (max-w-md)
- Google sign-in button: Full-width with logo
- Divider: "or continue with email"
- Email/password fields: Stacked, large spacing
- No distracting decorations

---

## Accessibility & Polish

- Focus rings: Prominent, using Tailwind's default ring utilities
- Semantic heading hierarchy on all pages
- Icon-only buttons include aria-labels
- Form errors: Inline below field, with icon indicator
- Keyboard navigation: Tab order follows visual hierarchy
- Loading states: Announce to screen readers