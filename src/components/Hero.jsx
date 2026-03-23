import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.6 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3v8m0 0l-3-3m3 3l3-3M3 13h10" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <div className="hero-ring"></div>
        <div className="hero-ring"></div>
        <div className="hero-ring"></div>
        <div className="hero-ring"></div>
        <div className="hero-ring"></div>
        <div className="hero-pulse"></div>
      </div>
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-label" variants={itemVariants}>
          Distributed Audio Infrastructure
        </motion.p>
        <motion.h1 className="hero-title" variants={itemVariants}>
          Audio that follows<span className="accent-dot">.</span>
        </motion.h1>
        <motion.p className="hero-subtitle" variants={itemVariants}>
          The intelligent audio infrastructure layer that turns scattered microphones into a single, seamless voice network for any space.
        </motion.p>
        <motion.div className="hero-actions" variants={itemVariants}>
          <a href="#" className="btn-primary">
            Download the Hub
            <DownloadIcon />
          </a>
          <a href="#pillars" className="btn-secondary">See how it works</a>
        </motion.div>
      </motion.div>
    </section>
  );
}
