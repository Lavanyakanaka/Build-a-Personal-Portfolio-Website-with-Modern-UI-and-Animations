import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  const profile = {
    name: 'Kella',
    role: 'Frontend Developer',
    intro:
      'I design and build delightful digital products with strong UX, clean architecture, and high performance.',
    shortBio:
      'I am a developer focused on creating reliable and expressive web interfaces. I enjoy turning complex requirements into simple, elegant user experiences. My current focus is modern React architectures, animation systems, and performance optimization. I value accessibility, maintainable code, and thoughtful interaction design.',
    learning:
      'Currently learning advanced motion systems, testing strategies for frontend apps, and production-grade CI workflows.',
    email: 'kella.dev@example.com',
    github: 'https://github.com/kella',
    linkedin: 'https://www.linkedin.com/in/kella',
    resume: '#',
  };

  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Next.js',
    'Vite',
    'Tailwind CSS',
    'Framer Motion',
    'Git',
    'CI/CD',
    'Responsive Design',
  ];

  const projects = [
    {
      title: 'Motion Commerce UI',
      description:
        'A polished storefront interface with interactive product galleries, animated filters, and checkout micro-interactions focused on conversion.',
      tech: ['React', 'Vite', 'Framer Motion', 'CSS Modules'],
      github: 'https://github.com/vercel/commerce',
      live: 'https://commerce.vercel.app/',
    },
    {
      title: 'Realtime Team Dashboard',
      description:
        'A responsive analytics dashboard featuring live widgets, clear data hierarchy, and accessibility-first interactions for distributed teams.',
      tech: ['React', 'TypeScript', 'Chart.js', 'Firebase'],
      github: 'https://github.com/firebase/quickstart-js',
      live: 'https://firebase.google.com/docs/web/setup',
    },
    {
      title: 'Portfolio CMS Starter',
      description:
        'A content-driven portfolio starter with reusable section blocks, smooth scrolling navigation, and SEO-ready metadata patterns.',
      tech: ['Next.js', 'MDX', 'Vercel', 'GitHub Actions'],
      github: 'https://github.com/vercel/next.js/tree/canary/examples/portfolio-starter-kit',
      live: 'https://nextjs.org/examples/portfolio-starter-kit',
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app">
      <Navigation isScrolled={isScrolled} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}

export default App;
