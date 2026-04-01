"use client";

import { useState } from "react";
import Link from "next/link";
import { properties } from "@/data/mock";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { AgentCard } from "@/components/ui/AgentCard";
import { ContactForm } from "@/components/ui/ContactForm";
import { formatPrice, getWhatsAppPropertyLink } from "@/lib/utils";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  ChevronRight,
  Check,
  ArrowLeft,
} from "lucide-react";

export default function PropertyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [isSaved, setIsSaved] = useState(false);
  const property = properties.find((p) => p.slug === params.slug) || properties[0];

  const priceLabel =
    property.priceUnit === "monthly"
      ? "/ شهرياً"
      : property.priceUnit === "yearly"
      ? "/ سنوياً"
      : "";

  return (
    <div className="pb-16 md:pb-24">
      {/* Breadcrumb */}
      <div className="bg-dark-50 py-3">
        <div className="container-custom flex items-center gap-2 text-body-sm text-dark-300">
          <Link href="/" className="hover:text-gold-500 transition-colors">
            الرئيسية
          </Link>
          <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          <Link
            href="/properties"
            className="hover:text-gold-500 transition-colors"
          >
            العقارات
          </Link>
          <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          <span className="text-dark">{property.title}</span>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="bg-dark-100">
        <div className="container-custom py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-xl overflow-hidden">
            <div className="aspect-[16/10] bg-gradient-to-br from-dark-200 to-dark-100 flex items-center justify-center">
              <svg className="w-20 h-20 text-dark-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-[16/10] bg-gradient-to-br from-dark-200 to-dark-100 flex items-center justify-center rounded-md"
                >
                  <svg className="w-10 h-10 text-dark-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                  </svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding !pt-8">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Title & Price */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex gap-2">
                    <Badge variant={property.type === "sale" ? "sale" : "rent"}>
                      {property.type === "sale" ? "للبيع" : "للإيجار"}
                    </Badge>
                    {property.isVerified && (
                      <Badge variant="verified">موثق</Badge>
                    )}
                    {property.isNew && <Badge variant="new">جديد</Badge>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsSaved(!isSaved)}
                      className="w-10 h-10 border border-dark-100 rounded-md flex items-center justify-center hover:bg-dark-50 transition-colors"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isSaved ? "fill-error text-error" : "text-dark-300"
                        }`}
                      />
                    </button>
                    <button className="w-10 h-10 border border-dark-100 rounded-md flex items-center justify-center hover:bg-dark-50 transition-colors">
                      <Share2 className="w-5 h-5 text-dark-300" />
                    </button>
                  </div>
                </div>

                <h1 className="text-heading-1 max-md:text-heading-2 font-bold text-dark mb-3">
                  {property.title}
                </h1>

                <div className="flex items-center gap-2 text-dark-400 mb-4">
                  <MapPin className="w-5 h-5" />
                  <span className="text-body">{property.location}</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-display max-md:text-heading-1 font-bold text-gold-500">
                    {formatPrice(property.price)}
                  </span>
                  {priceLabel && (
                    <span className="text-body text-dark-300">{priceLabel}</span>
                  )}
                </div>
              </div>

              {/* Quick Facts */}
              <div className="grid grid-cols-3 gap-4">
                {property.bedrooms > 0 && (
                  <div className="bg-dark-50 rounded-lg p-4 text-center">
                    <BedDouble className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                    <div className="text-heading-4 font-bold text-dark">
                      {property.bedrooms}
                    </div>
                    <div className="text-body-sm text-dark-300">غرف نوم</div>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="bg-dark-50 rounded-lg p-4 text-center">
                    <Bath className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                    <div className="text-heading-4 font-bold text-dark">
                      {property.bathrooms}
                    </div>
                    <div className="text-body-sm text-dark-300">حمامات</div>
                  </div>
                )}
                <div className="bg-dark-50 rounded-lg p-4 text-center">
                  <Maximize className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                  <div className="text-heading-4 font-bold text-dark">
                    {property.area}
                  </div>
                  <div className="text-body-sm text-dark-300">م²</div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-heading-3 font-bold text-dark mb-4">
                  وصف العقار
                </h2>
                <p className="text-body text-dark-500 leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-heading-3 font-bold text-dark mb-4">
                  المميزات
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 text-body text-dark-500"
                    >
                      <Check className="w-5 h-5 text-success flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <AgentCard agent={property.agent} />

              {/* Quick Actions */}
              <div className="bg-white rounded-lg shadow-md p-5 space-y-3">
                <a
                  href={getWhatsAppPropertyLink(property.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button
                    variant="whatsapp"
                    className="w-full"
                    icon={<MessageCircle className="w-5 h-5" />}
                  >
                    استفسر عبر واتساب
                  </Button>
                </a>
                <a href={`tel:${property.agent.phone}`} className="block">
                  <Button
                    variant="outline"
                    className="w-full"
                    icon={<Phone className="w-5 h-5" />}
                  >
                    اتصل بالوكيل
                  </Button>
                </a>
              </div>

              {/* Inquiry Form */}
              <div className="bg-white rounded-lg shadow-md p-5">
                <h3 className="text-heading-4 font-semibold text-dark mb-4">
                  أرسل استفسار
                </h3>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
