import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const skillsData = [
  { name: 'React', level: 95 },
  { name: 'Next.js', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'TypeScript', level: 85 },
  { name: 'Tailwind CSS', level: 95 },
  { name: 'Node.js', level: 85 },
  { name: 'HTML/CSS', level: 98 },
  { name: 'UI/UX Design', level: 80 },
];

const SkillBar = ({ skill, inView }) => (
  <motion.div
    className="mb-6"
    initial={{ opacity: 0, x: -20 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.6 }}
  >
    <div className="flex justify-between items-center mb-2">
      <span className="font-semibold text-gray-700 dark:text-gray-300">{skill.name}</span>
      <span className="text-indigo-600 dark:text-indigo-400 font-bold">{skill.level}%</span>
    </div>
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
      <motion.div
        className="h-full bg-gradient-to-r from-indigo-600 to-pink-600 rounded-full"
        initial={{ width: 0 }}
        animate={inView ? { width: `${skill.level}%` } : {}}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />
    </div>
  </motion.div>
);

export default function Skills() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950"
    >
      <motion.div
        className="container-custom"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-pink-600"></div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8">Technical Skills</h3>
            {skillsData.slice(0, 4).map((skill) => (
              <SkillBar key={skill.name} skill={skill} inView={inView} />
            ))}
          </motion.div>

          {/* Additional Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8">Design & Tools</h3>
            {skillsData.slice(4).map((skill) => (
              <SkillBar key={skill.name} skill={skill} inView={inView} />
            ))}
          </motion.div>
        </div>

        {/* Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold mb-6">Technologies I Use</h3>
          <div className="flex flex-wrap gap-4">
            {[
              'React', 'Next.js', 'Node.js', 'Express', 'MongoDB',
              'PostgreSQL', 'Tailwind CSS', 'Git', 'Docker', 'AWS'
            ].map((tech) => (
              <motion.span
                key={tech}
                className="px-4 py-2 bg-white dark:bg-slate-800 rounded-full text-gray-700 dark:text-gray-300 font-medium shadow-md"
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)' }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
