import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlowProps {
  color?: 'blue' | 'purple' | 'cyan' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  opacity?: number;
  animate?: boolean;
  className?: string;
}

export const Glow = ({ 
  color = 'blue', 
  size = 'lg', 
  position = 'center', 
  opacity = 0.1, 
  animate = true,
  className 
}: GlowProps) => {
  
  const colors = {
    blue: 'bg-studio-blue',
    purple: 'bg-purple-600',
    cyan: 'bg-cyan-400',
    white: 'bg-white',
  };

  const sizes = {
    sm: 'w-[200px] h-[200px] blur-[80px]',
    md: 'w-[400px] h-[400px] blur-[120px]',
    lg: 'w-[600px] h-[600px] blur-[150px]',
    xl: 'w-[800px] h-[800px] blur-[200px]',
  };

  const positions = {
    'top-left': 'top-[-10%] left-[-10%]',
    'top-right': 'top-[-10%] right-[-10%]',
    'bottom-left': 'bottom-[-10%] left-[-10%]',
    'bottom-right': 'bottom-[-10%] right-[-10%]',
    'center': 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  };

  return (
    <motion.div
      initial={animate ? { scale: 0.8, opacity: 0 } : { opacity }}
      animate={animate ? { 
        scale: [1, 1.1, 1], 
        opacity: [opacity, opacity * 1.5, opacity] 
      } : {}}
      transition={animate ? { 
        duration: 8, 
        repeat: Infinity, 
        ease: "easeInOut" 
      } : {}}
      className={cn(
        'absolute rounded-full pointer-events-none z-0',
        colors[color],
        sizes[size],
        positions[position],
        className
      )}
      style={{ opacity: animate ? undefined : opacity }}
    />
  );
};
