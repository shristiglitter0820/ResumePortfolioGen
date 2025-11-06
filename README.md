# Resume/Portfolio Generator SaaS

A production-grade web application for creating beautiful, professional resumes and portfolios with an Apple-inspired design.

## Features

- 🔐 **Firebase Authentication** - Google and Email/Password sign-in
- 📝 **Profile Builder** - Multi-step form with auto-save to Firestore
- 🎨 **Template Gallery** - Browse professionally designed templates
- ⚡ **Live Preview** - Real-time resume builder with instant updates
- 📤 **Multi-Format Export** - Export as PDF, DOCX, or HTML
- 🎯 **Custom Templates** - Create and edit your own templates
- ✨ **Auto-Polish** - Upload and normalize external templates
- ☁️ **Cloud Storage** - All data securely stored in Firebase

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Express.js, Node.js
- **Database**: Firebase Firestore
- **Storage**: Firebase Cloud Storage
- **Auth**: Firebase Authentication
- **Templating**: Handlebars.js
- **PDF Export**: Puppeteer
- **DOCX Export**: docx library

## Setup

### Prerequisites

- Node.js 20+
- Firebase project with:
  - Authentication (Google + Email/Password enabled)
  - Firestore Database
  - Cloud Storage

### Firebase Configuration

1. Create a Firebase project at [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable **Google** and **Email/Password** providers
   - Add your domain to Authorized domains

3. Create Firestore Database:
   - Go to Firestore Database
   - Create database in production mode
   - Deploy the security rules from `firestore.rules`

4. Enable Cloud Storage:
   - Go to Storage
   - Get started with default settings
   - Deploy the security rules from `storage.rules`

5. Get your Firebase config:
   - Go to Project Settings > General
   - Find your web app's Firebase configuration
   - Copy the values for the following secrets

### Environment Variables

Set these secrets in Replit Secrets or your `.env` file:

```
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_API_KEY=your-api-key
```

### Installation

```bash
npm install
```

### Running the App

```bash
npm run dev
```

The app will be available at the provided Replit URL.

## Security Rules

### Firestore Security Rules

Deploy the rules from `firestore.rules`:

```bash
firebase deploy --only firestore:rules
```

Key security features:
- Users can only read/write their own profiles
- System templates are read-only for users
- Users can CRUD their own templates
- Render jobs are private to users

### Storage Security Rules

Deploy the rules from `storage.rules`:

```bash
firebase deploy --only storage
```

Key security features:
- System templates are read-only
- User templates are private
- Rendered files are private to users
- File type and size restrictions

## Template Authoring Guide

### Handlebars Tokens

Templates use Handlebars syntax for dynamic data:

```handlebars
{{basics.firstName}} {{basics.lastName}}
{{basics.headline}}
{{basics.summary}}
{{contact.email}}
{{contact.phone}}
{{basics.location}}

{{#each skills}}
  {{this}}{{#unless @last}}, {{/unless}}
{{/each}}

{{#each experience}}
  <div>
    <strong>{{role}}</strong> at {{company}}
    <div>{{startDate}} - {{endDate}}</div>
    <ul>
      {{#each bullets}}
        <li>{{this}}</li>
      {{/each}}
    </ul>
  </div>
{{/each}}

{{#each projects}}
  <div>
    <h3>{{name}}</h3>
    <p>{{description}}</p>
    <p>{{join tech ", "}}</p>
  </div>
{{/each}}

{{#each education}}
  <div>
    <strong>{{degree}}</strong> - {{school}}
    <div>{{startDate}} - {{endDate}}</div>
  </div>
{{/each}}
```

### Available Helpers

- `formatDate` - Format dates
- `uppercase` - Convert to uppercase
- `join` - Join arrays with separator

### Creating Templates

1. Use the Template Editor (`/templates/new`)
2. Write HTML with Handlebars tokens
3. Use the live preview to test
4. Save and publish

### Uploading Templates

1. Upload `.html` or `.hbs` files
2. Use "Polish" to auto-normalize
3. Extracted CSS is saved separately
4. Placeholders are converted to tokens

## API Endpoints

### Profile Management

- `GET /api/profile/:userId` - Get user profile
- `PUT /api/profile/:userId` - Update profile

### Templates

- `GET /api/templates` - List all templates
- `GET /api/templates/:id` - Get specific template
- `POST /api/templates` - Create template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template
- `POST /api/templates/upload` - Upload & polish template

### Exports

- `POST /api/export/pdf` - Export as PDF
- `POST /api/export/docx` - Export as DOCX
- `POST /api/export/html` - Export as HTML

## Project Structure

```
├── client/               # Frontend React app
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom hooks (useAuth)
│   │   ├── lib/         # Firebase and utilities
│   │   └── index.css    # Tailwind styles
│   └── index.html
├── server/              # Backend Express app
│   ├── lib/            # Server utilities
│   │   ├── exporters.ts      # PDF/DOCX/HTML export
│   │   ├── handlebarsRenderer.ts
│   │   └── templatePolisher.ts
│   └── routes.ts       # API routes
├── shared/             # Shared types and schemas
│   └── schema.ts
├── firestore.rules     # Firestore security rules
└── storage.rules       # Storage security rules
```

## Deployment

### Replit Deployment

1. Ensure all environment variables are set in Replit Secrets
2. Click "Deploy" in Replit
3. Your app will be published with a `.replit.app` domain

### Firebase Setup

After deployment:
1. Add your production domain to Firebase Authorized domains
2. Deploy Firestore and Storage rules
3. Set up Firebase Hosting (optional)

## Testing

Key user flows to test:

1. **Authentication**
   - Sign up with email/password
   - Sign in with Google
   - Sign out

2. **Profile Management**
   - Fill in basic information
   - Add experience, projects, skills, education
   - Auto-save functionality

3. **Template Usage**
   - Browse system templates
   - Create custom template
   - Upload and polish external template

4. **Resume Building**
   - Select template
   - Live preview updates
   - Export as PDF/DOCX/HTML

5. **Security**
   - Users cannot access other users' data
   - Proper authentication required for protected routes

## Contributing

This is a production-ready SaaS application. For feature requests or bug reports, please create an issue.

## License

MIT
