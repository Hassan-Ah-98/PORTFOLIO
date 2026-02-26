# Modern Portfolio Website

A sleek, modern, single-page scrollable portfolio website built with Next.js, Framer Motion, and React Three Fiber.

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** React Three Fiber & Three.js
- **Icons:** Lucide React
- **Language:** TypeScript

## ✨ Features

- 🌙 **Dark Mode Design** - Sleek tech-forward dark theme with vibrant accents
- 🎨 **Glassmorphism UI** - Modern frosted glass effects on navigation and cards
- 🎬 **Smooth Animations** - Scroll-triggered animations using Framer Motion
- 🎯 **3D Interactive Hero** - Engaging 3D sphere animation in the hero section
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Performance Optimized** - Fast loading times and smooth scrolling
- 🎭 **Interactive Elements** - Hover effects, 3D card tilts, and transitions
- 📍 **Active Navigation** - Sticky navbar with active section highlighting

## 📂 Project Structure

```
PORTFOLIO/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and utilities
├── components/
│   ├── Navbar.tsx          # Sticky navigation bar
│   ├── Hero.tsx            # Hero section with 3D element
│   ├── About.tsx           # About me section
│   ├── Skills.tsx          # Skills with progress bars
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Project showcase cards
│   └── Contact.tsx         # Contact form and social links
├── public/                 # Static assets (images, fonts, etc.)
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Step 1: Navigate to the Project Directory

```powershell
cd "c:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"
```

### Step 2: Install Dependencies

Using npm:
```powershell
npm install
```

Using yarn:
```powershell
yarn install
```

Using pnpm:
```powershell
pnpm install
```

### Step 3: Run the Development Server

```powershell
npm run dev
```

Or with yarn:
```powershell
yarn dev
```

Or with pnpm:
```powershell
pnpm dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

### Step 4: Build for Production

```powershell
npm run build
npm start
```

## 🎨 Customization Guide

### 1. Personal Information

#### Update Hero Section
Edit `components/Hero.tsx`:
```typescript
// Line 60-70: Change your name and title
<h1>Md Aunullah Hassan</h1>
<h2>Data Engineer</h2>
```

#### Update About Section
Edit `components/About.tsx`:
```typescript
// Line 50-60: Modify your bio text
<p>Your bio here...</p>
```

### 2. Skills

Edit `components/Skills.tsx`:
```typescript
// Line 20-50: Update the skillCategories array
const skillCategories = [
  {
    category: 'Your Category',
    skills: [
      { name: 'Your Skill', level: 90 },
      // Add more skills...
    ],
  },
]
```

### 3. Experience

Edit `components/Experience.tsx`:
```typescript
// Line 20-40: Update the experiences array
const experiences = [
  {
    company: 'Your Company',
    position: 'Your Position',
    location: 'Location',
    period: 'Month Year - Present',
    description: ['Achievement 1', 'Achievement 2'],
    technologies: ['Tech1', 'Tech2'],
  },
]
```

### 4. Projects

Edit `components/Projects.tsx`:
```typescript
// Line 20-70: Update the projects array
const projects = [
  {
    title: 'Your Project',
    description: 'Project description...',
    technologies: ['Tech1', 'Tech2'],
    features: ['Feature 1', 'Feature 2'],
    links: {
      github: 'https://github.com/yourrepo',
      demo: 'https://yourproject.com',
    },
  },
]
```

### 5. Contact Information

Edit `components/Contact.tsx`:
```typescript
// Line 20-40: Update social links
const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/yourusername',
  },
  // Update other social links...
]

// Line 50-70: Update contact info
const contactInfo = [
  {
    label: 'Email',
    value: 'your.email@example.com',
  },
  // Update other contact details...
]
```

### 6. Color Scheme

Edit `tailwind.config.ts`:
```typescript
// Modify the color palette
colors: {
  primary: {
    DEFAULT: '#06b6d4', // Change to your preferred color
    dark: '#0891b2',
    light: '#22d3ee',
  },
}
```

## 🔧 Form Submission Setup

The contact form is currently set up with a placeholder. To make it functional:

1. **Using EmailJS:**
   - Install EmailJS: `npm install @emailjs/browser`
   - Set up an account at [emailjs.com](https://www.emailjs.com/)
   - Update the `handleSubmit` function in `components/Contact.tsx`

2. **Using a Backend API:**
   - Create your API endpoint
   - Replace the `handleSubmit` function with your API call

3. **Using Services like Formspree:**
   - Sign up at [formspree.io](https://formspree.io/)
   - Update the form action attribute

## 📱 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify

### Deploy to Other Platforms

Follow the [Next.js deployment documentation](https://nextjs.org/docs/deployment)

## 🐛 Troubleshooting

### Common Issues

1. **Yarn not installed error:**
   If you get "yarn is not recognized", use npm instead:
   ```powershell
   npm install
   npm run dev
   ```

2. **Module not found errors:**
   ```powershell
   Remove-Item -Recurse -Force node_modules, package-lock.json
   npm install
   ```

3. **Port already in use:**
   Next.js will automatically use the next available port (e.g., 3001).
   Or manually specify a port:
   ```powershell
   npm run dev -- -p 3002
   ```

4. **OneDrive/Cloud Storage Issues:**
   If you see `EINVAL: invalid argument, readlink` errors:
   - Clean the build folder:
     ```powershell
     Remove-Item -Recurse -Force .next
     npm run dev
     ```
   - **Best solution:** Move the project outside of OneDrive/cloud-synced folders
   - Cloud storage can interfere with Next.js symlinks

5. **Build errors:**
   - Ensure all imports are correct
   - Check that all required dependencies are installed
   - Verify TypeScript types are properly defined
   - Clear the cache: `Remove-Item -Recurse -Force .next`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For questions or feedback, reach out via:
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)

---

Built with ❤️ using Next.js, Tailwind CSS, Framer Motion, and React Three Fiber
