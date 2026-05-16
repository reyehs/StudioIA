import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
  hoverEffect?: 'scale' | 'glow' | 'none';
  variant?: 'glass' | 'solid' | 'borderless';
  onClick?: () => void;
}

export const Card = ({ 
  children, 
  className, 
  animate = true, 
  delay = 0, 
  hoverEffect = 'glow',
  variant = 'glass',
  onClick
}: CardProps) => {
  
  const variants = {
    glass: 'glass backdrop-blur-xl bg-white/[0.02] border-white/5',
    solid: 'bg-studio-dark border-white/5',
    borderless: 'bg-transparent border-none',
  };

  const hoverStyles = {
    scale: 'hover:scale-[1.02] transition-transform duration-300',
    glow: 'hover:border-studio-blue/30 hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-studio-blue/10',
    none: '',
  };

  const Component = animate ? motion.div : 'div';
  const animationProps = animate ? {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { delay, duration: 0.5 }
  } : {};

  return (
    <Component
      {...animationProps}
      onClick={onClick}
      className={cn(
        'rounded-[2.5rem] p-8 border',
        variants[variant],
        hoverStyles[hoverEffect],
        className
      )}
    >
      {children}
    </Component>
  );
};
