"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { faqs } from "@/data/mock";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqs[0].id);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="الأسئلة الشائعة"
          subtitle="إجابات على أكثر الأسئلة شيوعاً حول خدماتنا"
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.slice(0, 5).map((faq) => (
            <div
              key={faq.id}
              className="bg-white rounded-lg border border-dark-100 overflow-hidden transition-all"
            >
              <button
                onClick={() =>
                  setOpenId(openId === faq.id ? null : faq.id)
                }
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
                <div className="px-5 pb-5 text-body-sm text-dark-400 leading-relaxed border-t border-dark-50 pt-4">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/faq">
            <Button variant="ghost" icon={<ArrowLeft className="w-4 h-4" />}>
              عرض جميع الأسئلة
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
