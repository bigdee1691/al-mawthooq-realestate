"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { propertyCategories } from "@/data/mock";
import {
  Building,
  Home,
  Map,
  Store,
  Briefcase,
  Square,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  building: Building,
  home: Home,
  map: Map,
  store: Store,
  briefcase: Briefcase,
  square: Square,
};

export function Categories() {
  return (
    <section className="section-padding bg-offwhite">
      <div className="container-custom">
        <SectionHeading
          title="تصفح حسب النوع"
          subtitle="اختر نوع العقار الذي يناسب احتياجاتك"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {propertyCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Building;
            return (
              <Link
                key={cat.id}
                href={`/properties?category=${cat.id}`}
                className="group bg-white rounded-lg border border-dark-100 p-6 text-center transition-all duration-300 hover:border-gold-500 hover:shadow-gold"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-gold-50 rounded-lg flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                  <Icon className="w-7 h-7 text-gold-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-dark mb-1">{cat.name}</h3>
                <span className="text-caption text-dark-300">
                  {cat.count} عقار
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
