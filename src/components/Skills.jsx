import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const mastery = [
  { name: 'React', level: 92 },
  { name: 'TypeScript', level: 86 },
  { name: 'UI Animation', level: 88 },
  { name: 'Web Performance', level: 84 },
];

export default function Skills({ skills }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section id="skills" ref={ref} className="section section-mist">
      <motion.div
        className="container"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="section-heading">
          <p className="section-kicker">Skills</p>
          <h2>Technology Stack</h2>
        </motion.div>

        <div className="skills-layout">
          <motion.div className="skills-cloud" initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            {skills.map((skill) => (
              <span key={skill} className="skill-chip">{skill}</span>
            ))}
          </motion.div>

          <motion.div className="mastery-list" initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            {mastery.map((skill) => (
              <div key={skill.name} className="mastery-item">
                <div className="mastery-head">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="mastery-track">
                  <motion.div
                    className="mastery-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
