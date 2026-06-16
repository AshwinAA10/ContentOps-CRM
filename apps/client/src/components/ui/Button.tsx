import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'ai';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', isLoading, leftIcon, rightIcon, className = '', disabled, ...props }, ref) => {
    
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const sizeStyles = {
      sm: 'text-xs px-3 py-1.5 rounded-lg',
      md: 'text-sm px-4 py-2 rounded-xl',
      lg: 'text-base px-6 py-3 rounded-2xl',
    };

    const variantStyles = {
      primary: 'bg-slate-900 hover:bg-slate-800 text-white shadow-premium-sm focus-visible:ring-slate-900',
      secondary: 'bg-white hover:bg-slate-50 text-slate-700 border border-premium-border shadow-sm focus-visible:ring-slate-200',
      ghost: 'bg-transparent hover:bg-slate-100 text-slate-600 focus-visible:ring-slate-200',
      ai: 'bg-purple-100 hover:bg-purple-200 text-purple-700 border border-purple-200 shadow-sm focus-visible:ring-purple-500',
    };

    const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        className={combinedClassName}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <div className="w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
        )}
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {variant === 'ai' && !isLoading && !leftIcon && <Sparkles size={size === 'sm' ? 14 : 16} className="mr-2" />}
        {children as React.ReactNode}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
