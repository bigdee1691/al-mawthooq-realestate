"use client";

import { Button } from "@/components/ui/Button";
import { Search, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[85vh] max-md:min-h-[75vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-bl from-dark via-dark-600 to-dark">
        {/* Geometric Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="1" height="1" fill="white" opacity="0.3" />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        {/* Gold gradient accent */}
        <div className="absolute bottom-0 start-0 w-1/2 h-1/2 bg-gradient-to-tr from-gold-500/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <div className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
            <span className="text-body-sm text-white/80">
              شريكك الموثوق في عقارات عُمان
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-display-xl max-md:text-display font-extrabold text-white mb-6 leading-tight">
            عقارك{" "}
            <span className="text-gradient-gold bg-gradient-to-l from-gold-400 to-gold-300 bg-clip-text text-transparent">
              الموثوق
            </span>
            <br />
            في سلطنة عُمان
          </h1>

          {/* Subtitle */}
          <p className="text-body-lg max-md:text-body text-white/70 mb-10 max-w-xl leading-relaxed">
            نقدم لكم أفضل العقارات للبيع والإيجار في مختلف مناطق سلطنة عُمان
            مع خدمة احترافية وموثوقة تضمن لكم أفضل الصفقات
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link href="/properties">
              <Button
                variant="primary"
                size="lg"
                icon={<Search className="w-5 h-5" />}
              >
                تصفح العقارات
              </Button>
            </Link>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="whatsapp"
                size="lg"
                icon={<MessageCircle className="w-5 h-5" />}
              >
                تواصل عبر واتساب
              </Button>
            </a>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/10">
            {[
              { value: "+500", label: "عقار متاح" },
              { value: "+1000", label: "عميل سعيد" },
              { value: "+10", label: "سنوات خبرة" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-heading-2 font-bold text-gold-400">
                  {stat.value}
                </div>
                <div className="text-body-sm text-white/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
