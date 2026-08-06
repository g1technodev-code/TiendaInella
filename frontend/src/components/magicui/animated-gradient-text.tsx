import { cn } from "../../lib/utils";

export function AnimatedGradientText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex animate-gradient-move bg-[length:200%_auto] bg-gradient-to-r from-brand-400 via-fuchsia-400 to-brand-400 bg-clip-text font-semibold text-transparent",
        className
      )}
    >
      {children}
    </span>
  );
}
