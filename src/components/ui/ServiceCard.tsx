import { cn } from "@/lib/utils";
import type { Service } from "@/types";
import {
  Building2,
  KeyRound,
  Handshake,
  Megaphone,
  Settings,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  "building-2": Building2,
  "key-round": KeyRound,
  handshake: Handshake,
  megaphone: Megaphone,
  settings: Settings,
};

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const Icon = iconMap[service.icon] || Building2;

  return (
    <article
      className={cn(
        "bg-white rounded-lg border border-dark-100 p-8 transition-all duration-300 hover:border-gold-500 hover:shadow-gold group",
        className
      )}
    >
      <div className="w-14 h-14 bg-gold-50 rounded-lg flex items-center justify-center mb-5 group-hover:bg-gold-500 transition-colors">
        <Icon className="w-7 h-7 text-gold-500 group-hover:text-white transition-colors" />
      </div>
      <h3 className="text-heading-4 font-semibold text-dark mb-2">
        {service.title}
      </h3>
      <p className="text-body-sm text-dark-400 leading-relaxed mb-4">
        {service.description}
      </p>
      <span className="text-body-sm font-medium text-gold-500 group-hover:text-gold-600 transition-colors">
        اعرف المزيد &larr;
      </span>
    </article>
  );
}
