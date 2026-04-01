"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "./Badge";
import { cn, formatPrice, getWhatsAppPropertyLink } from "@/lib/utils";
import type { Property } from "@/types";
import {
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  MessageCircle,
} from "lucide-react";

interface PropertyCardProps {
  property: Property;
  className?: string;
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const priceLabel =
    property.priceUnit === "monthly"
      ? "/ شهرياً"
      : property.priceUnit === "yearly"
      ? "/ سنوياً"
      : "";

  return (
    <article
      className={cn(
        "group bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-dark-50">
        <div className="w-full h-full bg-gradient-to-br from-dark-100 to-dark-50 flex items-center justify-center">
          <svg className="w-16 h-16 text-dark-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          </svg>
        </div>

        {/* Save Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsSaved(!isSaved);
          }}
          className="absolute top-3 start-3 z-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:bg-white hover:scale-110"
          aria-label={isSaved ? "إزالة من المفضلة" : "حفظ في المفضلة"}
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-colors",
              isSaved ? "fill-error text-error" : "text-dark-300"
            )}
          />
        </button>

        {/* Badges */}
        <div className="absolute top-3 end-3 z-10 flex gap-2">
          <Badge variant={property.type === "sale" ? "sale" : "rent"}>
            {property.type === "sale" ? "للبيع" : "للإيجار"}
          </Badge>
          {property.isNew && <Badge variant="new">جديد</Badge>}
        </div>

        {/* Quick WhatsApp */}
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <a
            href={getWhatsAppPropertyLink(property.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-whatsapp text-white text-body-sm font-semibold py-2 rounded-md hover:bg-[#1FAD54] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            استفسر عبر واتساب
          </a>
        </div>
      </div>

      {/* Content */}
      <Link href={`/properties/${property.slug}`} className="block p-5">
        {/* Price */}
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-heading-3 font-bold text-gold-500">
            {formatPrice(property.price)}
          </span>
          {priceLabel && (
            <span className="text-body-sm text-dark-300">{priceLabel}</span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-heading-4 font-semibold text-dark mb-2 line-clamp-1 group-hover:text-gold-600 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-dark-400 text-body-sm mb-4">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span>{property.location}</span>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 pt-4 border-t border-dark-100">
          {property.bedrooms > 0 && (
            <div className="flex items-center gap-1.5 text-dark-300 text-body-sm">
              <BedDouble className="w-4 h-4" />
              <span>{property.bedrooms}</span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex items-center gap-1.5 text-dark-300 text-body-sm">
              <Bath className="w-4 h-4" />
              <span>{property.bathrooms}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5 text-dark-300 text-body-sm">
            <Maximize className="w-4 h-4" />
            <span>{property.area} م²</span>
          </div>
          {property.isVerified && (
            <div className="ms-auto">
              <Badge variant="verified">موثق</Badge>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
