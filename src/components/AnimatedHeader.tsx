import { motion } from 'motion/react';

interface AnimatedHeaderProps {
  text: string;
  className?: string;
  style?: 'fade-up' | 'glitch' | 'gradient' | 'typewriter';
}

export function AnimatedHeader({ text, className = '', style = 'gradient' }: AnimatedHeaderProps) {
  const letters = text.split('');

  if (style === 'typewriter') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold inline-flex">
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{
                duration: 0.1,
                delay: index * 0.08,
                ease: 'easeInOut',
              }}
              viewport={{ once: true, margin: '-100px' }}
              className="inline-block"
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            viewport={{ once: true }}
            className="inline-block ml-1 w-0.5 h-8 sm:h-10 lg:h-12 bg-primary"
          />
        </h2>
      </div>
    );
  }

  if (style === 'glitch') {
    return (
      <div className={`relative ${className}`}>
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold relative z-10"
        >
          {text}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 0.3, delay: 0.2 }}
          viewport={{ once: true }}
          className="absolute inset-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-cyan-500 blur-sm"
          style={{ transform: 'translate(-2px, 2px)' }}
        >
          {text}
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 0.3, delay: 0.25 }}
          viewport={{ once: true }}
          className="absolute inset-0 text-3xl sm:text-4xl lg:text-5xl font-bold text-pink-500 blur-sm"
          style={{ transform: 'translate(2px, -2px)' }}
        >
          {text}
        </motion.div>
      </div>
    );
  }

  if (style === 'gradient') {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-primary to-white bg-clip-text text-transparent pb-2"
        >
          {text}
        </motion.h2>
      </div>
    );
  }

  // Default: fade-up with letters
  return (
    <div className={`overflow-hidden ${className}`}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.05,
              ease: [0.33, 1, 0.68, 1],
            }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-block"
          >
            {letter === ' ' ? '\u00A0' : letter}
          </motion.span>
        ))}
      </h2>
    </div>
  );
}