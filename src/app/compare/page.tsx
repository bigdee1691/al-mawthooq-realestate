"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { GitCompareArrows, ArrowLeft } from "lucide-react";

export default function ComparePage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-20">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            مقارنة العقارات
          </h1>
          <div className="accent-line" />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* Empty State */}
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-dark-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <GitCompareArrows className="w-10 h-10 text-dark-200" />
            </div>
            <h2 className="text-heading-2 font-bold text-dark mb-3">
              لا توجد عقارات للمقارنة
            </h2>
            <p className="text-body text-dark-400 mb-8 max-w-md mx-auto">
              اختر عقارين أو أكثر من صفحة العقارات للمقارنة بينها
            </p>
            <Link href="/properties">
              <Button
                variant="primary"
                icon={<ArrowLeft className="w-5 h-5" />}
              >
                تصفح العقارات
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
