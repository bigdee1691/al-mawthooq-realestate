"use client";

import { Phone, MessageCircle, Search, Heart } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

export function MobileBottomBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-dark-100 shadow-xl">
      <div className="grid grid-cols-4 h-16">
        <a
          href="tel:+96890220221"
          className="flex flex-col items-center justify-center gap-0.5 text-dark hover:text-gold-500 transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[10px] font-medium">اتصل</span>
        </a>
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-whatsapp"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[10px] font-medium">واتساب</span>
        </a>
        <a
          href="/properties"
          className="flex flex-col items-center justify-center gap-0.5 text-dark hover:text-gold-500 transition-colors"
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-medium">بحث</span>
        </a>
        <a
          href="/properties/favorites"
          className="flex flex-col items-center justify-center gap-0.5 text-dark hover:text-gold-500 transition-colors"
        >
          <Heart className="w-5 h-5" />
          <span className="text-[10px] font-medium">المفضلة</span>
        </a>
      </div>
    </div>
  );
}
