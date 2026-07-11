import { HTMLAttributes } from "react";

export function GlassCard({ className = "", children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass-panel rounded-2xl shadow-glass ${className}`} {...rest}>
      {children}
    </div>
  );
}
