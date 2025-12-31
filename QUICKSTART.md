# Quick Start Guide

Get your portfolio up and running in minutes!

## Installation

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Customize in 5 Minutes

### 1. Update Your Name (Hero Section)
**File**: `components/portfolio/Hero.tsx`

```tsx
<h1>Your Name</h1>  // Line 30
```

### 2. Update About Text
**File**: `components/portfolio/Passion.tsx`

```tsx
<p>Hello! I'm a passionate...</p>  // Lines 60-70
```

### 3. Update Skills
**File**: `components/portfolio/Passion.tsx`

```tsx
const skills = [
  'JavaScript',  // Add your skills here
  'TypeScript',
  // ...
];
```

### 4. Add Your Projects
Create files in `projects/` folder (e.g., `my-project.md`):

```markdown
---
title: My Project
description: What it does
image: https://images.pexels.com/photos/XXXXXX/image.jpeg?auto=compress&cs=tinysrgb&w=800
technologies: React, Node.js
github: https://github.com/yourusername/project
demo: https://demo-url.com
featured: true
order: 1
---

Project description here...
```

### 5. Update Social Links
**File**: `components/portfolio/Contact.tsx`

```tsx
const socialLinks = [
  { href: 'https://github.com/YOUR_USERNAME' },     // Line 11
  { href: 'https://linkedin.com/in/YOUR_USERNAME' }, // Line 16
  { href: 'https://twitter.com/YOUR_USERNAME' },     // Line 21
  { href: 'mailto:YOUR_EMAIL@example.com' },         // Line 26
];
```

### 6. Update Metadata
**File**: `app/layout.tsx`

```tsx
metadataBase: new URL('https://yourportfolio.com'),  // Line 8
title: 'Your Name - Software Engineer',               // Line 9
```

## Deploy to AWS Amplify

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
3. Click "New app" > "Host web app"
4. Connect your GitHub repository
5. Click "Save and deploy"
6. Done! Your site is live.

## File Structure

```
portfolio/
├── app/
│   ├── page.tsx          # Main page (combines all sections)
│   ├── layout.tsx        # Metadata & SEO
│   └── globals.css       # Styles & animations
├── components/portfolio/
│   ├── Navigation.tsx    # Top navigation bar
│   ├── Hero.tsx          # Home section
│   ├── Passion.tsx       # About section
│   ├── Projects.tsx      # Projects showcase
│   └── Contact.tsx       # Contact section
├── projects/
│   ├── project-1.md      # Your projects (markdown)
│   └── project-2.md
└── lib/
    └── markdown.ts       # Markdown parser
```

## Detailed Guides

- **Full Customization**: See `CUSTOMIZATION.md`
- **AWS Deployment**: See `AWS_AMPLIFY_DEPLOYMENT.md`
- **Project Details**: See `README.md`

## Finding Images for Projects

1. Visit [Pexels.com](https://www.pexels.com/)
2. Search for tech images
3. Copy image URL
4. Add `?auto=compress&cs=tinysrgb&w=800`

Example: `https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=800`

## Common Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Check for linting errors
```

## Need More Help?

- See full documentation in `README.md`
- Step-by-step customization in `CUSTOMIZATION.md`
- Deployment guide in `AWS_AMPLIFY_DEPLOYMENT.md`

---

Happy building!
