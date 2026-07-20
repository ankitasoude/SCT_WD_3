import React, { memo } from 'react';
import { motion } from 'framer-motion';

const Button = memo(({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ariaLabel,
  icon: Icon,
  iconPosition = 'left',
  ...props
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'px-4 py-2 rounded-xl bg-transparent hover:bg-white/5 text-white transition-all duration-300',
    success: 'px-6 py-3 rounded-xl bg-success text-white font-semibold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-glow-primary',
    danger: 'px-6 py-3 rounded-xl bg-danger text-white font-semibold hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-glow-primary',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    icon: 'p-3 text-xl',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <motion.button
      type={type}
      className={baseClasses}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="w-5 h-5" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="w-5 h-5" />}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;