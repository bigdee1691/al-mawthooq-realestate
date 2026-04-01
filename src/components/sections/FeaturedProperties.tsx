"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { Button } from "@/components/ui/Button";
import { properties } from "@/data/mock";
import { ArrowLeft } from "lucide-react";

export function FeaturedProperties() {
  const featured = properties.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="عقارات مميزة"
          subtitle="اكتشف أفضل العقارات المختارة بعناية لتناسب احتياجاتك"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/properties">
            <Button variant="outline" icon={<ArrowLeft className="w-5 h-5" />}>
              عرض جميع العقارات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
