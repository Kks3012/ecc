'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AnimatedBlockProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedBlock({ children, className = '' }: AnimatedBlockProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}