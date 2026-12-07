import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type MotionElementTag = 'div' | 'section' | 'header' | 'nav' | 'p' | 'h1' | 'h2' | 'span' | 'article';

const motionTags: Record<MotionElementTag, React.ComponentType<HTMLMotionProps<any>>> = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  nav: motion.create('nav'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  span: motion.create('span'),
  article: motion.create('article'),
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: MotionElementTag;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
  style,
}) => {
  const MotionComponent = motionTags[as];

  return (
    <MotionComponent
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionComponent>
  );
};
