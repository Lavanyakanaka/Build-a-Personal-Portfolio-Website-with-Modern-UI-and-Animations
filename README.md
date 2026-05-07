# Personal Portfolio Website

A modern, fully responsive personal portfolio website built with React, Vite, and Tailwind CSS. Features advanced animations, parallax scrolling effects, and smooth interactions to showcase projects and skills professionally.

## Live Demo

🌐 **[View Live Portfolio](https://your-portfolio-url.vercel.app)**

## Features

✨ **Modern UI & Animations**
- Smooth fade and slide-in animations on scroll
- Parallax scrolling effects
- Glassmorphism design elements
- Gradient text and interactive buttons

📱 **Fully Responsive Design**
- Mobile-first approach
- Optimized for mobile (375px), tablet (768px), and desktop (1280px)
- Flexible grid layouts and adaptive typography

🎯 **Core Sections**
- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **About**: Personal bio and background information
- **Skills**: Visual skill bars with proficiency levels
- **Projects**: Showcase of featured projects with descriptions and links
- **Contact**: Contact form and social media links
- **Footer**: Navigation and social links

⚡ **Performance Optimized**
- Code splitting and lazy loading
- Image optimization (WebP format)
- Lighthouse score: 85+
- Fast load times with Vite bundler

♿ **Accessibility**
- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- Respects `prefers-reduced-motion` setting
- High contrast ratios

## Tech Stack

### Frontend
- **React** 18+ - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Intersection Observer** - Scroll-based animations

### Deployment
- **Vercel** - Hosting and continuous deployment
- **GitHub** - Version control and repository

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── public/
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## Customization

### Update Personal Information

1. **Hero Section** - Edit `src/components/Hero.jsx`
   - Change name, title, and bio
   - Update call-to-action buttons

2. **About Section** - Edit `src/components/About.jsx`
   - Replace bio text
   - Update current focus areas

3. **Skills Section** - Edit `src/components/Skills.jsx`
   - Modify skill names and proficiency levels
   - Add/remove technologies

4. **Projects Section** - Edit `src/components/Projects.jsx`
   - Replace project details
   - Update GitHub and demo links

5. **Contact Section** - Edit `src/components/Contact.jsx`
   - Update email address
   - Add social media links

### Customize Colors & Branding

Edit `tailwind.config.js` to customize colors and fonts.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Vercel will automatically deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Connect `dist` folder to Netlify

## Lighthouse Scores

- Performance: 85+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
