"use client";

import { useState } from "react";
import { faqs } from "@/data/mock";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { CTABanner } from "@/components/sections/CTABanner";

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            الأسئلة الشائعة
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-body-lg text-white/70">
            إجابات على أكثر الأسئلة شيوعاً حول خدماتنا
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg border border-dark-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-5 text-start"
                >
                  <span className="font-semibold text-dark pe-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-dark-300 flex-shrink-0 transition-transform duration-300",
                      openId === faq.id && "rotate-180"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openId === faq.id ? "max-h-96" : "max-h-0"
                  )}
                >
                  <div className="px-5 pb-5 text-body text-dark-400 leading-relaxed border-t border-dark-50 pt-4">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
