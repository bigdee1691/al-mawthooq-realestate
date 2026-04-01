"use client";

import Link from "next/link";
import { cn, getWhatsAppLink } from "@/lib/utils";
import type { Agent } from "@/types";
import { Phone, MessageCircle, Star, Building2 } from "lucide-react";

interface AgentCardProps {
  agent: Agent;
  className?: string;
}

export function AgentCard({ agent, className }: AgentCardProps) {
  return (
    <article
      className={cn(
        "bg-white rounded-lg shadow-md p-6 text-center transition-all duration-300 hover:shadow-lg group",
        className
      )}
    >
      {/* Avatar */}
      <div className="w-20 h-20 mx-auto mb-4 rounded-full border-3 border-gold-500 bg-gold-50 flex items-center justify-center overflow-hidden">
        <span className="text-heading-2 font-bold text-gold-600">
          {agent.name.charAt(0)}
        </span>
      </div>

      {/* Info */}
      <Link href={`/agents/${agent.slug}`}>
        <h3 className="text-heading-4 font-semibold text-dark mb-1 group-hover:text-gold-600 transition-colors">
          {agent.name}
        </h3>
      </Link>
      <p className="text-body-sm text-dark-300 mb-3">{agent.title}</p>

      {/* Stats */}
      <div className="flex items-center justify-center gap-4 mb-4 text-body-sm">
        <div className="flex items-center gap-1 text-gold-500">
          <Star className="w-4 h-4 fill-gold-500" />
          <span>{agent.rating}</span>
        </div>
        <div className="flex items-center gap-1 text-dark-300">
          <Building2 className="w-4 h-4" />
          <span>{agent.propertiesCount} عقار</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <a
          href={`tel:${agent.phone}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-md border border-dark-100 text-dark text-body-sm font-medium hover:bg-dark hover:text-white transition-all"
        >
          <Phone className="w-4 h-4" />
          اتصل
        </a>
        <a
          href={getWhatsAppLink(agent.whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-whatsapp text-white text-body-sm font-medium hover:bg-[#1FAD54] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          واتساب
        </a>
      </div>
    </article>
  );
}
