import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export default function Hero({ profile }) {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero section">
      <Parallax speed={-20} className="hero-orb hero-orb-left" />
      <Parallax speed={15} className="hero-orb hero-orb-right" />

      <motion.div
        className="container hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-chip">
          <span>
            Available for freelance and full-time opportunities
          </span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="hero-title">
          {profile.name}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="hero-role"
        >
          {profile.role}
        </motion.p>

        <motion.p variants={itemVariants} className="hero-intro">
          {profile.intro}
        </motion.p>

        <motion.div variants={itemVariants} className="hero-actions">
          <button
            onClick={scrollToContact}
            className="btn btn-primary"
          >
            Contact Me
          </button>
          <a
            href="#projects"
            className="btn btn-secondary"
          >
            View My Work
          </a>
          <a href={profile.resume} className="btn btn-ghost">
            Download Resume
          </a>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          aria-hidden="true"
        >
          Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
