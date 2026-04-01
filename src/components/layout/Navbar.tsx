"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import {
  Phone,
  Menu,
  X,
  ChevronDown,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

const navLinks = [
  { label: "الرئيسية", href: "/" },
  {
    label: "العقارات",
    href: "/properties",
    children: [
      { label: "جميع العقارات", href: "/properties" },
      { label: "عقارات للبيع", href: "/properties?type=sale" },
      { label: "عقارات للإيجار", href: "/properties?type=rent" },
    ],
  },
  { label: "المناطق", href: "/areas" },
  { label: "خدماتنا", href: "/services" },
  { label: "من نحن", href: "/about" },
  { label: "المدونة", href: "/blog" },
  { label: "تواصل معنا", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileOpen]);

  return (
    <>
      {/* Utility Bar */}
      <div className="bg-dark-600 text-white text-body-sm hidden md:block">
        <div className="container-custom flex items-center justify-between py-2">
          <div className="flex items-center gap-6">
            <a
              href="tel:+96890220221"
              className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span dir="ltr">+968 9022 0221</span>
            </a>
            <a
              href="https://instagram.com/TRUSTED_REALESTATE"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              @TRUSTED_REALESTATE
            </a>
          </div>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-whatsapp transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            تواصل عبر واتساب
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white transition-all duration-300",
          isScrolled && "shadow-md"
        )}
      >
        <div className="container-custom flex items-center justify-between h-[100px]">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <img
              src="/images/logo.png"
              alt="الموثوق للعقارات - Trusted Real Estate"
              className="h-[80px] md:h-[90px] w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative group"
                onMouseEnter={() =>
                  link.children && setOpenDropdown(link.label)
                }
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-2 text-body-sm font-medium text-dark hover:text-gold-500 transition-colors rounded-md"
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && openDropdown === link.label && (
                  <div className="absolute top-full end-0 w-48 bg-white rounded-lg shadow-lg border border-dark-100 py-2 mt-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-body-sm text-dark hover:bg-gold-50 hover:text-gold-600 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="primary" size="sm">
              أضف عقارك
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md hover:bg-dark-50 transition-colors"
            aria-label={isMobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {isMobileOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 bg-dark/95 lg:hidden">
          <div className="flex flex-col h-full pt-20 pb-8 px-6 overflow-y-auto">
            <nav className="flex-1 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block py-3.5 text-heading-4 text-white hover:text-gold-400 transition-colors border-b border-white/10"
                  >
                    {link.label}
                  </Link>
                  {link.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="block py-2.5 pe-6 text-body text-white/70 hover:text-gold-400 transition-colors"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>

            {/* Mobile CTA */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-whatsapp text-white py-3.5 rounded-md font-semibold text-body"
              >
                <MessageCircle className="w-5 h-5" />
                تواصل عبر واتساب
              </a>
              <a
                href="tel:+96890220221"
                className="flex items-center justify-center gap-2 w-full border border-white/20 text-white py-3.5 rounded-md font-semibold text-body"
              >
                <Phone className="w-5 h-5" />
                <span dir="ltr">+968 9022 0221</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
