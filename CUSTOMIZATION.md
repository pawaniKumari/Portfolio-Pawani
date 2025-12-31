# Customization Guide

This guide will help you personalize your portfolio website with your own information.

## Quick Start Checklist

- [ ] Update personal information in Hero section
- [ ] Customize About section with your story
- [ ] Update skills and technologies
- [ ] Add your projects as markdown files
- [ ] Update social media links
- [ ] Change contact email
- [ ] Update site metadata
- [ ] Replace placeholder text

## Step-by-Step Customization

### 1. Hero Section (Home)

**File**: `components/portfolio/Hero.tsx`

Replace these lines:

```tsx
<h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-slate-900 mb-6">
  Your Name  {/* ← Change this */}
</h1>
<h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-600 mb-8">
  I build things for the web.  {/* ← Change this */}
</h2>
<p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed mb-12">
  I'm a software engineering undergraduate...  {/* ← Change this */}
</p>
```

### 2. About / Passion Section

**File**: `components/portfolio/Passion.tsx`

Update your bio:

```tsx
<p className="text-lg text-slate-600 leading-relaxed mb-6">
  Hello! I'm a passionate software engineering undergraduate...
  {/* ← Write your story here */}
</p>
```

Update your skills:

```tsx
const skills = [
  'JavaScript',   // Add or remove skills
  'TypeScript',
  'React',
  // ... add your skills
];
```

Customize passion cards:

```tsx
const passions = [
  {
    icon: Code2,
    title: 'Clean Code',           // Change title
    description: 'Writing maintainable...',  // Change description
  },
  // ... customize all 4 cards
];
```

### 3. Projects

**Location**: `projects/` directory

Each project is a separate markdown file. Create files like `my-awesome-project.md`:

```markdown
---
title: My Awesome Project
description: What your project does in one sentence
image: https://images.pexels.com/photos/XXXXXX/image.jpeg?auto=compress&cs=tinysrgb&w=800
technologies: Technology 1, Technology 2, Technology 3
github: https://github.com/yourusername/project-name
demo: https://your-project-demo.com
featured: true
order: 1
---

Write a detailed description of your project here.

Include:
- What problem it solves
- Key features
- Technologies used
- What you learned
- Results or impact
```

**Finding Images**:
1. Visit [Pexels.com](https://www.pexels.com/)
2. Search for relevant images (code, technology, web design, etc.)
3. Click on an image
4. Right-click and "Copy image address"
5. Add `?auto=compress&cs=tinysrgb&w=800` to the URL for optimization

**Example URLs**:
- Technology: `https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg`
- Coding: `https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg`
- Web design: `https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg`

### 4. Contact Section

**File**: `components/portfolio/Contact.tsx`

Update social links:

```tsx
const socialLinks = [
  {
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/YOUR_USERNAME',  // ← Change this
    color: 'hover:text-slate-900',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://linkedin.com/in/YOUR_USERNAME',  // ← Change this
    color: 'hover:text-blue-600',
  },
  {
    name: 'Twitter',
    icon: Twitter,
    href: 'https://twitter.com/YOUR_USERNAME',  // ← Change this
    color: 'hover:text-sky-500',
  },
  {
    name: 'Email',
    icon: Mail,
    href: 'mailto:YOUR_EMAIL@example.com',  // ← Change this
    color: 'hover:text-cyan-600',
  },
];
```

Update contact text:

```tsx
<p className="text-lg text-slate-600 leading-relaxed mb-12 max-w-2xl mx-auto">
  I'm currently looking for new opportunities...
  {/* ← Change this message */}
</p>
```

Update footer:

```tsx
<p className="text-sm text-slate-500">
  Designed & Built by Your Name  {/* ← Change your name */}
</p>
```

### 5. Site Metadata (SEO)

**File**: `app/layout.tsx`

Update metadata:

```tsx
export const metadata: Metadata = {
  title: 'Your Name - Software Engineer',  // ← Change this
  description: 'Portfolio of a passionate software engineering undergraduate...',  // ← Change this
  openGraph: {
    images: [
      {
        url: 'YOUR_IMAGE_URL',  // ← Change to your photo or project image
      },
    ],
  },
  // ...
};
```

### 6. Navigation

**File**: `components/portfolio/Navigation.tsx`

The navigation automatically updates based on sections. If you want to change the logo:

```tsx
<button
  onClick={() => scrollToSection('#home')}
  className="text-xl lg:text-2xl font-bold text-slate-900 hover:text-cyan-600 transition-colors"
>
  Portfolio  {/* ← Change to your name or initials */}
</button>
```

## Color Customization

The default theme uses **cyan** as the accent color. To change it:

### Option 1: Find and Replace
1. Open your code editor
2. Find all instances of `cyan` in the `components/portfolio/` directory
3. Replace with your preferred color:
   - `blue` - Professional blue
   - `green` - Fresh green
   - `orange` - Energetic orange
   - `rose` - Warm rose
   - `violet` - Creative violet (if desired)

### Option 2: Custom Colors
Add custom colors to `tailwind.config.ts`:

```ts
theme: {
  extend: {
    colors: {
      brand: {
        50: '#...',
        100: '#...',
        // ... define all shades
        600: '#...',  // Main color
      },
    },
  },
},
```

Then replace `cyan-600` with `brand-600` throughout your components.

## Typography

The site uses the Inter font. To change it:

**File**: `app/layout.tsx`

```tsx
import { Inter, Poppins, Roboto } from 'next/font/google';

const font = Poppins({  // ← Change font
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

// Then use it:
<body className={font.className}>{children}</body>
```

## Adding a Resume Download

Add a resume button to the Hero or Contact section:

```tsx
<a
  href="/resume.pdf"
  download
  className="inline-block px-8 py-4 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-all"
>
  Download Resume
</a>
```

Place your `resume.pdf` in the `public/` folder.

## Testing Your Changes

1. Save your files
2. Check the browser (with dev server running)
3. Test on mobile view (browser dev tools)
4. Test all links work correctly
5. Verify smooth scrolling
6. Check project modals open correctly

## Need Help?

If something doesn't work:
1. Check the browser console for errors (F12)
2. Make sure the dev server is running (`npm run dev`)
3. Verify file paths are correct
4. Check for typos in imports

## Final Steps Before Deployment

- [ ] Test all links
- [ ] Verify all images load
- [ ] Check mobile responsiveness
- [ ] Update all placeholder text
- [ ] Test contact form/email links
- [ ] Run `npm run build` successfully
- [ ] Check for console errors
- [ ] Proofread all content
