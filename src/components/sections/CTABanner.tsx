import { Button } from "@/components/ui/Button";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

export function CTABanner() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      {/* Gold Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-l from-gold-500 to-gold-600" />

      {/* Geometric Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 end-0 w-64 h-64 border-2 border-white rotate-45 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 start-0 w-48 h-48 border-2 border-white rotate-12 translate-y-1/2 -translate-x-1/2" />
        <div className="absolute top-1/2 start-1/3 w-32 h-32 border border-white/30 rotate-45" />
      </div>

      <div className="container-custom relative z-10 text-center">
        <h2 className="text-heading-1 max-md:text-heading-2 font-bold text-white mb-4">
          هل تبحث عن عقارك المثالي؟
        </h2>
        <p className="text-body-lg text-white/90 mb-8 max-w-xl mx-auto">
          تواصل معنا الآن واحصل على استشارة مجانية من خبرائنا العقاريين
        </p>
        <div className="flex flex-wrap justify-center gap-4">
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
          <a href="tel:+96890220221">
            <Button
              variant="secondary"
              size="lg"
              icon={<Phone className="w-5 h-5" />}
            >
              اتصل بنا الآن
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
