# Portfolio Website

A modern, responsive portfolio website built with Next.js, featuring a clean design and markdown-based project management.

## Features

- **Modern Design**: Clean, minimalist aesthetic inspired by professional portfolios
- **Smooth Animations**: Fade-in effects and smooth scrolling for enhanced UX
- **Markdown-based Projects**: Easy content management through markdown files
- **Responsive**: Mobile-first design that looks great on all devices
- **Fast Performance**: Optimized with Next.js for lightning-fast load times
- **SEO Optimized**: Meta tags and structured data for better search visibility

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
portfolio-website/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main portfolio page
│   ├── layout.tsx         # Root layout with metadata
│   └── globals.css        # Global styles and animations
├── components/
│   └── portfolio/         # Portfolio components
│       ├── Navigation.tsx # Sticky navigation bar
│       ├── Hero.tsx       # Hero section
│       ├── Passion.tsx    # About/Passion section
│       ├── Projects.tsx   # Projects showcase
│       └── Contact.tsx    # Contact section
├── lib/
│   └── markdown.ts        # Markdown parsing utilities
└── projects/              # Project markdown files
    ├── project-1.md
    ├── project-2.md
    └── ...
```

## Managing Projects

### Adding a New Project

1. Create a new markdown file in the `projects/` directory (e.g., `my-project.md`)

2. Add the frontmatter and content:

```markdown
---
title: Your Project Title
description: A brief description of your project
image: https://images.pexels.com/photos/example.jpeg
technologies: React, Node.js, MongoDB
github: https://github.com/yourusername/project
demo: https://your-demo-url.com
featured: true
order: 1
---

Detailed description of your project goes here.

You can use multiple paragraphs to describe:
- Key features
- Technologies used
- Challenges overcome
- Results achieved
```

### Project Metadata Fields

- `title`: Project name (required)
- `description`: Short description shown on project cards (required)
- `image`: URL to project image from Pexels or your own hosting (required)
- `technologies`: Comma-separated list of technologies (required)
- `github`: Link to GitHub repository (optional)
- `demo`: Link to live demo (optional)
- `featured`: Whether to feature this project (true/false)
- `order`: Display order (lower numbers appear first)

### Finding Images

Use [Pexels](https://www.pexels.com/) for free, high-quality stock images:
1. Search for relevant keywords
2. Copy the image URL
3. Add `?auto=compress&cs=tinysrgb&w=800` to optimize loading

## Customization

### Personal Information

Update these files with your information:

1. **Hero Section** (`components/portfolio/Hero.tsx`):
   - Replace "Your Name" with your name
   - Update the description

2. **Passion Section** (`components/portfolio/Passion.tsx`):
   - Update the about text
   - Modify the skills list
   - Customize the passion cards

3. **Contact Section** (`components/portfolio/Contact.tsx`):
   - Update social media links
   - Change email address
   - Modify contact text

4. **Metadata** (`app/layout.tsx`):
   - Update the title
   - Change the description
   - Replace OG image URL

### Styling

The design uses a cyan color scheme. To change colors:

1. Open `components/portfolio/` files
2. Replace `cyan` with your preferred color (e.g., `blue`, `green`, `orange`)
3. Tailwind will automatically generate the appropriate shades

### Adding Sections

To add new sections:

1. Create a new component in `components/portfolio/`
2. Import and add it to `app/page.tsx`
3. Add a corresponding link in `components/portfolio/Navigation.tsx`

## Deployment to AWS Amplify

### Prerequisites

- AWS Account
- GitHub repository with your code

### Deployment Steps

1. **Push your code to GitHub**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Connect to AWS Amplify**:
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click "New app" > "Host web app"
   - Connect your GitHub repository
   - Select your repository and branch

3. **Configure Build Settings**:
   - Amplify will auto-detect Next.js
   - Use these build settings if needed:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

4. **Deploy**:
   - Click "Save and deploy"
   - Wait for the build to complete
   - Your site will be live at the provided URL

5. **Custom Domain** (Optional):
   - Go to "Domain management" in Amplify Console
   - Add your custom domain
   - Follow the DNS configuration steps

### Automatic Deployments

AWS Amplify automatically deploys your site when you push to your connected branch. To deploy updates:

```bash
git add .
git commit -m "Update content"
git push
```

## Building for Production

Test your production build locally:

```bash
npm run build
npm start
```

## Contributing

Feel free to fork this project and customize it for your own portfolio!

## License

MIT License - feel free to use this for your own portfolio.
