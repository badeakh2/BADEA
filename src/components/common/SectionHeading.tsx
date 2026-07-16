import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
  light?: boolean;
  level?: 'h1' | 'h2';
}

export default function SectionHeading({ eyebrow, title, body, align = 'left', light = false, level = 'h2' }: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'items-start';
  const Heading = level;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col gap-3 max-w-2xl ${alignClass}`}
    >
      {eyebrow && (
        <span className={`text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-gold-300' : 'text-emerald-600'}`}>
          {eyebrow}
        </span>
      )}
      <Heading className={`text-3xl sm:text-4xl font-bold leading-tight ${light ? 'text-white' : 'text-navy-900'}`}>
        {title}
      </Heading>
      {body && <p className={`text-base sm:text-lg leading-relaxed ${light ? 'text-navy-100' : 'text-navy-600'}`}>{body}</p>}
    </motion.div>
  );
}
