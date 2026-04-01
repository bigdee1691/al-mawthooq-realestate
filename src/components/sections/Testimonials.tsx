"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/mock";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () =>
    setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section className="section-padding bg-offwhite">
      <div className="container-custom">
        <SectionHeading
          title="ماذا يقول عملاؤنا"
          subtitle="آراء عملائنا هي أفضل شهادة على جودة خدماتنا"
        />

        <div className="max-w-3xl mx-auto">
          {/* Testimonial Card */}
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 text-center relative">
            {/* Quote Icon */}
            <div className="w-12 h-12 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Quote className="w-6 h-6 text-gold-500" />
            </div>

            {/* Stars */}
            <div className="flex items-center justify-center gap-1 mb-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < testimonials[current].rating
                      ? "fill-gold-500 text-gold-500"
                      : "fill-dark-100 text-dark-100"
                  }`}
                />
              ))}
            </div>

            {/* Text */}
            <blockquote className="text-body-lg text-dark-500 leading-relaxed mb-6">
              &ldquo;{testimonials[current].text}&rdquo;
            </blockquote>

            {/* Author */}
            <div>
              <div className="font-semibold text-dark text-heading-4">
                {testimonials[current].name}
              </div>
              {testimonials[current].location && (
                <div className="text-body-sm text-dark-300 mt-1">
                  {testimonials[current].location}
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-dark-100 flex items-center justify-center hover:bg-dark hover:text-white hover:border-dark transition-all"
              aria-label="السابق"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current
                      ? "bg-gold-500 w-8"
                      : "bg-dark-200 hover:bg-dark-300"
                  }`}
                  aria-label={`شهادة ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-dark-100 flex items-center justify-center hover:bg-dark hover:text-white hover:border-dark transition-all"
              aria-label="التالي"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
