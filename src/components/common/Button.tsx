import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
type Size = 'sm' | 'md' | 'lg';

const variantClasses: Record<Variant, string> = {
  primary: 'bg-navy-800 text-white hover:bg-navy-700 focus-visible:ring-navy-800',
  secondary: 'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-600',
  outline: 'border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white focus-visible:ring-navy-800',
  ghost: 'text-navy-800 hover:bg-navy-50 focus-visible:ring-navy-800',
  gold: 'bg-gold-400 text-navy-900 hover:bg-gold-500 focus-visible:ring-gold-400',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm sm:text-base',
  lg: 'px-8 py-4 text-base sm:text-lg',
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  fullWidth?: boolean;
  children: ReactNode;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as?: 'button'; to?: undefined; href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & { as: 'link'; to: string; href?: undefined };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as: 'a'; href: string; to?: undefined };

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export default function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, iconPosition = 'end', fullWidth, className = '', children } = props;
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'start' && <span aria-hidden="true">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'end' && <span aria-hidden="true">{icon}</span>}
    </>
  );

  if (props.as === 'link') {
    const { to, as: _as, variant: _v, size: _s, icon: _icon, iconPosition: _ip, fullWidth: _fw, className: _cn, children: _c, ...rest } = props;
    return (
      <Link to={to} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  if (props.as === 'a') {
    const { href, as: _as, variant: _v, size: _s, icon: _icon, iconPosition: _ip, fullWidth: _fw, className: _cn, children: _c, ...rest } = props;
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  const { as: _as, variant: _v, size: _s, icon: _icon, iconPosition: _ip, fullWidth: _fw, className: _cn, children: _c, ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}
