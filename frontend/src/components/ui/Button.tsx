import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gold";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-holo-lilac via-indigo to-plasma-teal text-void font-semibold hover:shadow-[0_0_30px_rgba(185,167,255,0.4)] hover:scale-[1.02]",
  secondary:
    "glass text-text hover:bg-white/10 border border-white/15",
  ghost: "text-muted hover:text-text hover:bg-white/5",
  gold: "bg-gradient-to-r from-ion-gold to-holo-lilac text-void font-semibold hover:shadow-[0_0_30px_rgba(255,214,107,0.4)] hover:scale-[1.02]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-holo-lilac/50 disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
