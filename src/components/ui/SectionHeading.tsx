import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && "text-center", "mb-12", className)}>
      <h2 className="text-heading-1 max-md:text-heading-2 font-bold text-dark mb-4">
        {title}
      </h2>
      <div
        className={cn("accent-line mb-4", centered && "mx-auto")}
      />
      {subtitle && (
        <p className="text-body-lg text-dark-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
