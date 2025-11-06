# Resume/Portfolio Generator SaaS

## Project Overview
A production-grade web application for creating beautiful, professional resumes and portfolios with an Apple-inspired design. Users can choose from expertly designed templates, create custom templates, and export their resumes in multiple formats (PDF, DOCX, HTML).

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui, Wouter (routing)
- **Backend**: Express.js, Node.js
- **Database**: Firebase Firestore
- **Storage**: Firebase Cloud Storage
- **Authentication**: Firebase Auth (Google + Email/Password)
- **Templating**: Handlebars.js
- **PDF Export**: Puppeteer
- **DOCX Export**: docx library
- **Deployment**: Replit

## Key Features
1. **Firebase Authentication** - Secure Google and email/password sign-in
2. **Profile Builder** - Multi-step form with tabs (Basics, Experience, Projects, Skills, Education)
3. **Template Gallery** - Browse and search system templates
4. **Custom Templates** - Create and edit templates with Monaco editor
5. **Live Preview Builder** - Real-time resume preview with template selection
6. **Multi-Format Export** - PDF, DOCX, and HTML export functionality
7. **Template Upload & Polish** - Upload external templates and auto-normalize them
8. **Cloud Storage** - All user data stored securely in Firebase

## Architecture

### Frontend (client/)
- **Pages**: Landing, Login, Dashboard, ProfileEdit, Builder, Templates, MyTemplates, TemplateEditor, Settings
- **Components**: ProtectedRoute wrapper for auth-guarded pages
- **Hooks**: useAuth for Firebase authentication state
- **Libraries**: Firebase SDK, Firestore, Storage

### Backend (server/)
- **API Routes**: Profile management, Template CRUD, Export endpoints, Upload/Polish
- **Export Services**: Puppeteer (PDF), docx library (DOCX), Handlebars rendering (HTML)
- **Template Processing**: DOMPurify sanitization, CSS extraction, token normalization

### Shared (shared/)
- **Schemas**: Zod validation schemas for Profile, Template, RenderJob, Auth
- **Types**: TypeScript types derived from Zod schemas

## Firebase Configuration

### Environment Variables
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_API_KEY`

### Firestore Collections
- `profiles/{userId}` - User resume data
- `templates` - System templates (read-only for users)
- `userTemplates/{userId}/items` - User custom templates
- `renderJobs` - Export job tracking

### Storage Structure
- `/templates/system/{templateId}/` - System template files
- `/templates/user/{userId}/{templateId}/` - User template files
- `/renders/{userId}/` - Exported resumes
- `/users/{userId}/assets/` - User-uploaded assets

## Security Rules
- **Firestore**: Users can only read/write their own profiles and templates
- **Storage**: Private user folders, read-only system templates
- See `firestore.rules` and `storage.rules` for details

## Design System
- **Apple-inspired**: Clean, generous whitespace, subtle shadows, SF Pro-like fonts
- **Colors**: Blue primary (#3B82F6), neutral grays, subtle accents
- **Typography**: Inter font family, clear hierarchy
- **Spacing**: Consistent 8px grid system (2, 3, 4, 6, 8, 12, 16, 24 units)
- **Components**: shadcn/ui with custom Apple-like styling
- **Borders**: Rounded (0.75rem default), larger for cards (1.5rem)
- **Shadows**: Subtle, used sparingly for depth

## Seed Templates
1. **Minimal Pro** - Single column, clean typography, strong hierarchy
2. **Split Ledger** - Two-column layout, sidebar for contact/skills
3. **Timeline** - Chronological timeline design with visual markers

## User Flows

### Authentication Flow
1. Land on public landing page
2. Click "Get Started" → redirects to /login
3. Sign up with email/password or Google
4. Redirect to /dashboard

### Resume Creation Flow
1. Dashboard → "Edit Profile"
2. Fill in profile details across tabs
3. Dashboard → "Browse Templates" or "Open Builder"
4. Builder: Select template, see live preview
5. Export as PDF/DOCX/HTML

### Custom Template Flow
1. Dashboard → "Create Template"
2. Write Handlebars/HTML in Monaco editor
3. See live preview with sample data
4. Upload existing template → Auto-polish
5. Save and use in builder

## Recent Changes
- **2025-01-06**: Initial project setup with complete MVP features
  - Implemented all frontend pages with Apple-inspired design
  - Set up Firebase integration (Auth, Firestore, Storage)
  - Created backend API routes for profile, templates, and exports
  - Added Puppeteer PDF export, docx library for DOCX export
  - Created 3 professional seed templates (Minimal Pro, Split Ledger, Timeline)
  - Implemented template polishing pipeline with DOMPurify
  - Added Firestore and Storage security rules
  - Configured design tokens with Inter font and blue/gray color scheme

## User Preferences
- Clean, minimal Apple-inspired design
- Professional and entrepreneur-grade UI
- Generous whitespace and subtle effects
- Focus on usability and accessibility

## Development Notes
- Auto-save functionality in profile editor (not yet implemented in backend)
- Template preview uses sample data
- Export APIs are functional but not yet connected to Firebase Storage
- Security rules should be deployed to Firebase before production use

## Known Limitations
- Template preview is currently static sample data
- Export files are not yet uploaded to Firebase Storage (done in-memory)
- No template versioning yet
- No collaborative editing yet
- Admin features for publishing system templates not implemented

## Next Steps (Future Enhancements)
- Connect profile editor to Firestore for real-time saving
- Upload export results to Firebase Storage
- Implement render job tracking and status
- Add template versioning and diff viewing
- Implement collaborative template sharing
- Add AI Polish feature for automatic template enhancement
- Create webhook system for export completion notifications
