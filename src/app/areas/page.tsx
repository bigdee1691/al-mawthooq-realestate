import type { Metadata } from "next";
import Link from "next/link";
import { areas } from "@/data/mock";
import { MapPin, ArrowLeft } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "المناطق | الموثوق للعقارات",
  description: "استكشف أفضل المناطق العقارية في سلطنة عُمان",
};

export default function AreasPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            المناطق
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-body-lg text-white/70">
            استكشف أفضل المناطق العقارية في سلطنة عُمان
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => (
              <Link
                key={area.id}
                href={`/areas/${area.slug}`}
                className="group relative rounded-xl overflow-hidden min-h-[280px] bg-gradient-to-br from-dark-500 to-dark-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <div className="flex items-center gap-1.5 text-gold-400 text-body-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    {area.propertiesCount} عقار متاح
                  </div>
                  <h2 className="text-heading-2 font-bold text-white mb-1">
                    {area.name}
                  </h2>
                  <p className="text-body-sm text-white/70 mb-3">
                    {area.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm text-gold-400">
                      متوسط السعر: {formatPrice(area.averagePrice)}
                    </span>
                    <span className="flex items-center gap-1 text-body-sm text-white font-medium group-hover:gap-2 transition-all">
                      استكشف
                      <ArrowLeft className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
