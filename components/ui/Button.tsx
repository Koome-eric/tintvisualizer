import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ variant = "primary", className = "", children, ...rest }: Props) {
  const base =
    "focus-ring inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none";
  const styles = {
    primary: "bg-volt text-white shadow-volt hover:bg-[#5a8fff] active:scale-[0.98]",
    secondary: "bg-steel/60 text-white border border-chrome/10 hover:bg-steel active:scale-[0.98]",
    ghost: "text-mist hover:text-white",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}
