import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface CardProps extends HTMLMotionProps<"div"> {
  hoverable?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, className = '', hoverable = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hoverable ? { y: -2, boxShadow: '0 8px 30px -12px rgba(0,0,0,0.12)' } : undefined}
        transition={{ duration: 0.2 }}
        className={`bg-white rounded-3xl border border-premium-border shadow-premium-sm overflow-hidden ${hoverable ? 'cursor-pointer' : ''} ${className}`}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
