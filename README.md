# Flow Landing Page

A modern, fully responsive landing page for **Flow** - a powerful productivity tool designed for students and professionals. Built with Next.js 14+ (App Router) and Tailwind CSS.

## 🚀 Features

- **Hero Section** - Bold heading with gradient text, clear CTAs, and animated background
- **Features Section** - 6 feature cards with icons and hover effects
- **Testimonials Section** - Interactive carousel with user feedback
- **Pricing Section** - 3 pricing tiers (Free, Pro, Enterprise) with highlighted recommended plan
- **Footer** - Complete navigation, social links, and brand information
- **Dark/Light Theme** - Responsive theme toggle with system preference detection
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **SEO Optimized** - Complete metadata, Open Graph, and Twitter cards

## 🛠️ Tech Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **Tailwind CSS** (with dark mode support)
- **Lucide React** (for icons)
- **Vercel v0** (for UI component generation)

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with SEO metadata
│   ├── page.tsx             # Main landing page
│   └── globals.css          # Global styles and Tailwind imports
├── components/
│   ├── ui/
│   │   ├── theme-provider.tsx   # Theme context provider
│   │   └── theme-toggle.tsx     # Theme toggle button
│   └── sections/
│       ├── hero.tsx             # Hero section (v0 generated)
│       ├── features.tsx         # Features section (v0 generated)
│       ├── testimonials.tsx     # Testimonials section (v0 generated)
│       ├── pricing.tsx          # Pricing section (v0 generated)
│       └── footer.tsx           # Footer section (v0 generated)
├── public/
│   └── assets/              # Static assets (images, etc.)
└── README.md
```

## 🎨 Vercel v0 Component Generation

All major UI sections were generated using **Vercel v0** prompts. Each component file contains the original v0 prompt as a comment at the top:

1. **Hero Section** (`components/sections/hero.tsx`)
   - Prompt: "Create a modern hero section with a bold heading, short subtext, and a clear CTA button. Include a gradient background and smooth animations. Make it fully responsive."

2. **Features Section** (`components/sections/features.tsx`)
   - Prompt: "Create a features section with 3+ feature cards, each with an icon, title, and description. Use a grid layout that's responsive (1 column mobile, 2 tablet, 3 desktop). Add hover effects and smooth transitions."

3. **Testimonials Section** (`components/sections/testimonials.tsx`)
   - Prompt: "Create a testimonials section with a carousel of user feedback cards. Include user avatars, names, roles, star ratings, and quotes. Add navigation arrows and smooth transitions. Make it fully responsive with touch support."

4. **Pricing Section** (`components/sections/pricing.tsx`)
   - Prompt: "Create a pricing section with 3 tiers (Free, Pro, Enterprise). Each tier should have a title, price, feature list with checkmarks, and a CTA button. Highlight the recommended plan. Use a responsive grid layout with hover effects."

5. **Footer Section** (`components/sections/footer.tsx`)
   - Prompt: "Create a modern footer with brand name, navigation links organized in columns, social media icons, and copyright. Make it responsive with a clean layout that works on all screen sizes."

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sayeedeshmukh/landing-page.git
cd landing-page
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📦 Deployment to Vercel

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build settings
4. Click "Deploy" and your site will be live!

Alternatively, use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## 🎯 Features Breakdown

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Fluid typography and spacing

### Theme Support
- Light and dark modes
- System preference detection
- Smooth theme transitions
- Persistent theme selection (localStorage)

### Animations
- Fade-in animations on hero section
- Hover effects on cards and buttons
- Smooth carousel transitions
- Animated background blobs

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

Built with ❤️ using Next.js and Tailwind CSS


