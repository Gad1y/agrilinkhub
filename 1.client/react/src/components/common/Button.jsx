import React from 'react';

/**
 * Reusable Button Component with multiple variants
 * Variants: primary, secondary, outline, ghost, danger
 * Sizes: sm, md, lg
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  className = '',
  as: Component = 'button',
  type,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

  // Size variants
  const sizeStyles = {
    sm: '',
    md: '',
    lg: 'px-4 py-2.5',
  };

  // Variant styles
  const variantStyles = {
    primary: 'border-slate-900 bg-slate-900 text-white hover:border-emerald-700 hover:bg-emerald-700 focus:ring-slate-300',
    secondary: 'border-emerald-600 bg-emerald-600 text-white hover:border-emerald-700 hover:bg-emerald-700 focus:ring-emerald-300',
    outline: 'border-slate-300 bg-white text-slate-700 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 focus:ring-slate-300',
    ghost: 'border-transparent bg-transparent text-slate-700 hover:border-slate-200 hover:bg-slate-100 focus:ring-slate-300',
    danger: 'border-red-600 bg-red-600 text-white hover:border-red-700 hover:bg-red-700 focus:ring-red-300',
  };

  // Combine styles
  const buttonClass = `
    ${baseStyles}
    ${sizeStyles[size]}
    ${variantStyles[variant]}
    ${fullWidth ? 'w-full' : ''}
    ${className}
  `;

  // Icon and children order
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 16 : size === 'md' ? 20 : 24} />}
    </>
  );

  const buttonProps = Component === 'button'
    ? { type: type || 'button', disabled }
    : {};

  return (
    <Component className={buttonClass} {...buttonProps} {...props}>
      {content}
    </Component>
  );
}

export default Button;
