import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function About({ profile }) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section id="about" ref={ref} className="section section-light">
      <motion.div
        className="container"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <motion.div variants={fadeInUp} className="section-heading">
          <p className="section-kicker">About</p>
          <h2>Who I Am</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div variants={fadeInUp} className="profile-card">
            <div className="avatar" aria-hidden="true">
              KD
            </div>
            <h3>{profile.name}</h3>
            <p>{profile.role}</p>
          </motion.div>

          <motion.div variants={fadeInUp} className="about-content">
            <p>
              {profile.shortBio}
            </p>
            <div className="about-note">
              <h3>Currently Learning</h3>
              <p>{profile.learning}</p>
            </div>
            <a href="#contact" className="btn btn-primary">Let's Connect</a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
