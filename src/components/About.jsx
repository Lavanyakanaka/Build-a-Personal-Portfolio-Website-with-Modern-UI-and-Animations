import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function About() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 bg-white dark:bg-slate-950 relative"
    >
      <motion.div
        className="container-custom"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        {/* Section Title */}
        <motion.div variants={fadeInUp} className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-600 to-pink-600"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center"
          >
            <div className="w-64 h-64 bg-gradient-to-br from-indigo-400 to-pink-400 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
              👨‍💻
            </div>
          </motion.div>

          {/* Content */}
          <motion.div variants={fadeInUp} className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              I'm a passionate full-stack developer with 5+ years of experience building web
              applications. I love creating beautiful interfaces and writing clean, maintainable
              code that makes a difference.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to
              open-source projects, or sharing my knowledge with the community. I'm constantly
              learning and improving my craft.
            </p>

            <div className="pt-4">
              <h3 className="text-xl font-semibold mb-4">What I'm Currently Working On</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Building scalable React applications, learning Web3, and exploring AI/ML
                integration in web projects.
              </p>
            </div>

            <motion.a
              href="#contact"
              className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors mt-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
