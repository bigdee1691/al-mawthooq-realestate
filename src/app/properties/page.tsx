import type { Metadata } from "next";
import { FilterBar } from "@/components/ui/FilterBar";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { properties } from "@/data/mock";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Grid3X3, List, Map } from "lucide-react";

export const metadata: Metadata = {
  title: "العقارات | الموثوق للعقارات",
  description: "تصفح جميع العقارات المتاحة للبيع والإيجار في سلطنة عُمان",
};

export default function PropertiesPage() {
  return (
    <div className="pb-16 md:pb-24">
      {/* Page Header */}
      <div className="bg-dark py-12 md:py-16">
        <div className="container-custom">
          <h1 className="text-heading-1 max-md:text-heading-2 font-bold text-white mb-2">
            العقارات
          </h1>
          <p className="text-body text-white/60">
            تصفح جميع العقارات المتاحة للبيع والإيجار
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="container-custom -mt-8 relative z-10 mb-8">
        <FilterBar />
      </div>

      {/* Results Header */}
      <div className="container-custom">
        <div className="flex items-center justify-between mb-6">
          <p className="text-body text-dark-400">
            <span className="font-semibold text-dark">{properties.length}</span>{" "}
            عقار متاح
          </p>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-md bg-dark text-white flex items-center justify-center">
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-md border border-dark-100 text-dark-300 flex items-center justify-center hover:bg-dark-50 transition-colors">
              <List className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 rounded-md border border-dark-100 text-dark-300 flex items-center justify-center hover:bg-dark-50 transition-colors">
              <Map className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <button className="w-10 h-10 rounded-md bg-gold-500 text-white font-semibold">
            1
          </button>
          <button className="w-10 h-10 rounded-md border border-dark-100 text-dark hover:bg-dark-50 transition-colors">
            2
          </button>
          <button className="w-10 h-10 rounded-md border border-dark-100 text-dark hover:bg-dark-50 transition-colors">
            3
          </button>
        </div>
      </div>
    </div>
  );
}
