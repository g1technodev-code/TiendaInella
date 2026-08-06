import { cn } from "../../lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  background?: string;
}

export function ShimmerButton({
  children,
  className,
  shimmerColor = "rgba(255,255,255,0.7)",
  background = "#7c3aed",
  ...props
}: ShimmerButtonProps) {
  return (
    <button
      style={{ background }}
      className={cn(
        "group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg px-5 py-2.5 font-medium text-white",
        "transition-transform duration-300 ease-out hover:scale-[1.03] active:scale-95",
        className
      )}
      {...props}
    >
      <span
        style={{ background: `linear-gradient(75deg, transparent 40%, ${shimmerColor} 50%, transparent 60%)` }}
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-2/3 -skew-x-12 animate-shimmer-slide"
      />
      <span className="relative">{children}</span>
    </button>
  );
}
