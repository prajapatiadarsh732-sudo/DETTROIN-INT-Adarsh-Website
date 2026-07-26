import { forwardRef } from "react";

const variants = {
  primary:
    "bg-gold-500 text-navy-950 hover:bg-gold-400 focus-visible:outline-navy-900 shadow-[0_12px_30px_rgba(233,173,56,.25)]",
  secondary:
    "bg-white/7 border border-white/20 text-white hover:bg-white/14 backdrop-blur",
  outline:
    "bg-white border border-navy-900/15 text-navy-900 hover:bg-navy-900 hover:text-white shadow-sm",
};

/**
 * Shared button used for every CTA in the site so hover/focus/transition
 * behaviour stays identical across Hero, Admissions, Contact, etc.
 */
const Button = forwardRef(function Button(
  { as = "button", variant = "primary", className = "", children, ...props },
  ref
) {
  const Comp = as;
  return (
    <Comp
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-bold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
});

export default Button;
