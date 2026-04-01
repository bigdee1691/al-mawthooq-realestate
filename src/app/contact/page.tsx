import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "تواصل معنا | الموثوق للعقارات",
  description: "تواصل مع الموثوق للعقارات - نحن هنا لمساعدتك في جميع احتياجاتك العقارية",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
              تواصل معنا
            </h1>
            <div className="accent-line mb-6" />
            <p className="text-body-lg text-white/70 leading-relaxed">
              نحن هنا لمساعدتك. تواصل معنا عبر أي من الطرق التالية
            </p>
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
