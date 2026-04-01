"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areas } from "@/data/mock";
import { MapPin, ArrowLeft } from "lucide-react";

export function PopularAreas() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="مناطق مميزة في عُمان"
          subtitle="استكشف أفضل المناطق العقارية في سلطنة عُمان"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* First large card */}
          <Link
            href={`/areas/${areas[0].slug}`}
            className="group relative md:col-span-2 md:row-span-2 rounded-lg overflow-hidden min-h-[300px] md:min-h-[420px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-dark-600 to-dark-400" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
              <div className="flex items-center gap-2 text-gold-400 text-body-sm mb-2">
                <MapPin className="w-4 h-4" />
                {areas[0].propertiesCount} عقار متاح
              </div>
              <h3 className="text-heading-1 max-md:text-heading-2 font-bold text-white mb-2">
                {areas[0].name}
              </h3>
              <p className="text-body text-white/70 mb-4 max-w-md">
                {areas[0].description}
              </p>
              <span className="inline-flex items-center gap-2 text-gold-400 font-medium group-hover:gap-3 transition-all">
                استكشف المنطقة
                <ArrowLeft className="w-4 h-4" />
              </span>
            </div>
          </Link>

          {/* Smaller cards */}
          {areas.slice(1, 5).map((area) => (
            <Link
              key={area.id}
              href={`/areas/${area.slug}`}
              className="group relative rounded-lg overflow-hidden min-h-[200px]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-dark-500 to-dark-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <div className="flex items-center gap-1.5 text-gold-400 text-caption mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {area.propertiesCount} عقار
                </div>
                <h3 className="text-heading-3 font-bold text-white">
                  {area.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
