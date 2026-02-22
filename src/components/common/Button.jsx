import React from 'react';

const Button = ({
  children,
  variant = 'default',
  icon: Icon,
  className = '',
  disabled = false,
  type = 'button',
  title,
  'aria-label': ariaLabel,
  onClick,
  ...props
}) => {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-xs)',
    borderRadius: 'var(--radius-md)',
    border: 'none',
    background: 'transparent',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all var(--transition-fast)',
    fontFamily: 'inherit',
    minHeight: 'calc(36px * var(--scale))',
    padding: 'var(--space-sm) var(--space-md)',
    opacity: disabled ? 0.5 : 1,
  };

  const variantStyles = {
    default: {
      ...baseStyles,
    },
    icon: {
      ...baseStyles,
      width: 'calc(36px * var(--scale))',
      height: 'calc(36px * var(--scale))',
      padding: 0,
      minHeight: 'calc(36px * var(--scale))',
    },
    subtle: {
      ...baseStyles,
      color: 'var(--color-text-secondary)',
    },
    primary: {
      ...baseStyles,
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-text-inverse)',
    },
    send: {
      ...baseStyles,
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-text-inverse)',
      width: 'calc(36px * var(--scale))',
      height: 'calc(36px * var(--scale))',
      padding: 0,
      minHeight: 'calc(36px * var(--scale))',
    },
  };

  const handleMouseEnter = e => {
    if (variant === 'subtle') {
      e.currentTarget.style.color = 'var(--color-text-primary)';
      e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
    } else if (variant === 'primary' || variant === 'send') {
      e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)';
      e.currentTarget.style.boxShadow =
        '0 calc(4px * var(--scale)) calc(12px * var(--scale)) var(--color-accent-glow)';
      e.currentTarget.style.transform = 'translateY(calc(-1px * var(--scale)))';
    } else {
      e.currentTarget.style.backgroundColor = 'var(--color-bg-tertiary)';
    }
  };

  const handleMouseLeave = e => {
    const style = variantStyles[variant];
    e.currentTarget.style.backgroundColor = style.backgroundColor || 'transparent';
    e.currentTarget.style.color = style.color;
    e.currentTarget.style.boxShadow = 'none';
    e.currentTarget.style.transform = 'none';
  };

  const style = variantStyles[variant] || baseStyles;

  return (
    <button
      type={type}
      className={className}
      style={style}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      title={title}
      aria-label={ariaLabel || title}
      {...props}
    >
      {Icon && <Icon size={20} />}
      {children}
    </button>
  );
};

export default Button;
