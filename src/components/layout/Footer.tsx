import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  MessageCircle,
  Clock,
} from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

const quickLinks = [
  { label: "الرئيسية", href: "/" },
  { label: "العقارات", href: "/properties" },
  { label: "المناطق", href: "/areas" },
  { label: "من نحن", href: "/about" },
  { label: "المدونة", href: "/blog" },
  { label: "تواصل معنا", href: "/contact" },
  { label: "الأسئلة الشائعة", href: "/faq" },
];

const serviceLinks = [
  { label: "بيع العقارات", href: "/services#sale" },
  { label: "تأجير العقارات", href: "/services#rent" },
  { label: "وساطة عقارية", href: "/services#brokerage" },
  { label: "التسويق العقاري", href: "/services#marketing" },
  { label: "إدارة المباني", href: "/services#management" },
  { label: "حاسبة التمويل", href: "/calculator" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <img
                src="/images/logo-white.png"
                alt="الموثوق للعقارات - Trusted Real Estate"
                className="h-[100px] w-auto"
              />
            </div>
            <p className="text-body-sm text-white/60 leading-relaxed mb-6">
              شريكك الموثوق في سوق العقارات العُماني. نقدم خدمات عقارية
              متكاملة تشمل البيع والشراء والتأجير والوساطة وإدارة المباني
              بمهنية عالية وشفافية تامة.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/TRUSTED_REALESTATE"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center hover:bg-gold-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-md flex items-center justify-center hover:bg-whatsapp transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-body-lg mb-5">روابط سريعة</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/60 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-body-lg mb-5">خدماتنا</h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-white/60 hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-body-lg mb-5">تواصل معنا</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+96890220221"
                  className="flex items-start gap-3 text-white/60 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="text-body-sm" dir="ltr">
                    <div>+968 9022 0221</div>
                    <div>+968 9909 0822</div>
                    <div>+968 9563 3995</div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@trusted-re.om"
                  className="flex items-center gap-3 text-body-sm text-white/60 hover:text-gold-400 transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  info@trusted-re.om
                </a>
              </li>
              <li className="flex items-start gap-3 text-body-sm text-white/60">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>شارع الإزدهار، بوشر، مسقط، سلطنة عُمان</span>
              </li>
              <li className="flex items-center gap-3 text-body-sm text-white/60">
                <Clock className="w-5 h-5 flex-shrink-0" />
                <span>السبت - الخميس: 9:00 ص - 6:00 م</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-body-sm text-white/40">
          <p>
            &copy; {new Date().getFullYear()} الموثوق للعقارات. جميع الحقوق
            محفوظة.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-white/60 transition-colors"
            >
              سياسة الخصوصية
            </Link>
            <Link
              href="/terms"
              className="hover:text-white/60 transition-colors"
            >
              الشروط والأحكام
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
