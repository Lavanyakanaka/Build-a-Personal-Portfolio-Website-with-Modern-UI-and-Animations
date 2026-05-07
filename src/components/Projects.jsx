import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A fully-featured e-commerce platform with product catalog, shopping cart, payment integration, and admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: '🛒'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'Shadcn UI', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: '✓'
  },
  {
    id: 3,
    title: 'Social Media Analytics',
    description: 'Social media analytics platform that tracks engagement metrics across multiple platforms with beautiful data visualizations.',
    tech: ['React', 'Chart.js', 'Express', 'PostgreSQL', 'AWS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: '📊'
  },
];

const ProjectCard = ({ project, inView }) => (
  <motion.div
    className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
    initial={{ opacity: 0, y: 20 }}
    animate={inView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.6 }}
    whileHover={{ translateY: -10 }}
  >
    {/* Project Image/Icon */}
    <div className="h-48 bg-gradient-to-br from-indigo-400 to-pink-400 flex items-center justify-center text-7xl">
      {project.image}
    </div>

    {/* Project Content */}
    <div className="p-6">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        {project.title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-6">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 text-sm rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-4">
        <motion.a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg text-center font-semibold hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          GitHub
        </motion.a>
        <motion.a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg text-center font-semibold hover:bg-indigo-700 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Live Demo
        </motion.a>
      </div>
    </div>
  </motion.div>
);

export default function Projects() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 bg-white dark:bg-slate-950"
    >
      <motion.div
        className="container-custom"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-pink-600"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4">
            Here are some of my recent projects showcasing my skills and expertise
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              inView={inView}
            />
          ))}
        </div>

        {/* View All Projects */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 rounded-lg font-semibold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects →
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
