import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Contact({ profile }) {

  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const contactMethods = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedin,
      href: profile.linkedin,
    },
    {
      label: 'GitHub',
      value: profile.github,
      href: profile.github,
    },
  ];

  return (
    <section id="contact" ref={ref} className="section section-mist">
      <motion.div
        className="container"
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-heading"
        >
          <p className="section-kicker">Contact</p>
          <h2>Let's Build Something Great</h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="contact-card"
          >
            <h3>Quick Message</h3>
            <p>
              Prefer email? Use the button below and I will reply as soon as possible.
            </p>
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Send Email
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="contact-links"
          >
            {contactMethods.map((method) => (
              <a key={method.label} href={method.href} target="_blank" rel="noopener noreferrer" className="contact-link-item">
                <strong>{method.label}</strong>
                <span>{method.value}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
