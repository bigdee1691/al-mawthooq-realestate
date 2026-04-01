import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "sale" | "rent" | "new" | "featured" | "verified" | "default";
  children: React.ReactNode;
  className?: string;
}

const variants = {
  sale: "bg-gold-500 text-white",
  rent: "bg-info text-white",
  new: "bg-success text-white",
  featured: "bg-dark text-gold-500",
  verified: "bg-success/10 text-success border border-success",
  default: "bg-dark-50 text-dark-500",
};

export function Badge({ variant = "default", children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-sm text-caption font-semibold",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
