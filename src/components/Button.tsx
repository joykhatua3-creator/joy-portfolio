import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    to?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

type ButtonAsLink = BaseProps & {
  to: string;
  href?: undefined;
  onClick?: () => void;
  "aria-label"?: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsAnchor | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#63D6A5] text-[#0B1120] font-semibold hover:bg-[#52c494] focus-visible:ring-2 focus-visible:ring-[#63D6A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]",
  secondary:
    "bg-[#141D2E] text-[#F1F5F9] border border-[#273449] font-medium hover:bg-[#1E293B] hover:border-[#63D6A5]/50 focus-visible:ring-2 focus-visible:ring-[#63D6A5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]",
  ghost:
    "bg-transparent text-[#A5B4C8] font-medium hover:text-[#F1F5F9] hover:bg-[#1E293B]/70 focus-visible:ring-2 focus-visible:ring-[#63D6A5]",
};

const sizeClasses: Record<Size, string> = {
  sm: "min-h-[44px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-[48px] px-6 py-3 text-base",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = `inline-flex items-center justify-center gap-2 rounded-[10px] transition-all duration-200 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if ("to" in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={props["aria-label"]}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchorProps } = props;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...buttonProps } = props;
  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
