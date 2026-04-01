"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { Calculator, Info } from "lucide-react";

export default function CalculatorPage() {
  const [price, setPrice] = useState(100000);
  const [downPayment, setDownPayment] = useState(20);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(5);
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const principal = price * (1 - downPayment / 100);
    const monthlyRate = rate / 100 / 12;
    const numPayments = years * 12;

    if (monthlyRate === 0) {
      setResult(principal / numPayments);
      return;
    }

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    setResult(monthly);
  };

  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            حاسبة التمويل العقاري
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-body-lg text-white/70">
            احسب قسطك الشهري التقريبي للتمويل العقاري
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-2xl">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="space-y-6">
              <div>
                <label className="block text-body-sm font-medium text-dark-500 mb-2">
                  قيمة العقار (ر.ع)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body focus:outline-none focus:border-gold-500 transition-colors"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-body-sm font-medium text-dark-500 mb-2">
                  الدفعة المقدمة ({downPayment}%)
                </label>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full accent-gold-500"
                />
                <div className="flex justify-between text-caption text-dark-300 mt-1">
                  <span>10%</span>
                  <span className="font-semibold text-gold-500">
                    {formatPrice(price * (downPayment / 100))}
                  </span>
                  <span>50%</span>
                </div>
              </div>

              <div>
                <label className="block text-body-sm font-medium text-dark-500 mb-2">
                  مدة التمويل ({years} سنة)
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-gold-500"
                />
                <div className="flex justify-between text-caption text-dark-300 mt-1">
                  <span>5 سنوات</span>
                  <span>30 سنة</span>
                </div>
              </div>

              <div>
                <label className="block text-body-sm font-medium text-dark-500 mb-2">
                  نسبة الفائدة ({rate}%)
                </label>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="0.5"
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-gold-500"
                />
                <div className="flex justify-between text-caption text-dark-300 mt-1">
                  <span>2%</span>
                  <span>10%</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={calculate}
                icon={<Calculator className="w-5 h-5" />}
              >
                احسب القسط الشهري
              </Button>

              {result !== null && (
                <div className="bg-gold-50 rounded-lg p-6 text-center border border-gold-200">
                  <p className="text-body-sm text-dark-400 mb-2">
                    القسط الشهري التقريبي
                  </p>
                  <p className="text-display max-md:text-heading-1 font-bold text-gold-600">
                    {formatPrice(Math.round(result))}
                  </p>
                  <p className="text-caption text-dark-300 mt-2 flex items-center justify-center gap-1">
                    <Info className="w-3.5 h-3.5" />
                    هذا تقدير تقريبي وقد يختلف حسب البنك والشروط
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
