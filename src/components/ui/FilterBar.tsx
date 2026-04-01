"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Search, SlidersHorizontal, X } from "lucide-react";

export function FilterBar() {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
      {/* Main Search Row */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Type */}
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            نوع العرض
          </label>
          <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
            <option value="">الكل</option>
            <option value="sale">للبيع</option>
            <option value="rent">للإيجار</option>
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            نوع العقار
          </label>
          <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
            <option value="">جميع الأنواع</option>
            <option value="apartment">شقة</option>
            <option value="villa">فيلا</option>
            <option value="land">أرض</option>
            <option value="commercial">تجاري</option>
            <option value="office">مكتب</option>
            <option value="studio">استوديو</option>
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            الموقع
          </label>
          <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
            <option value="">جميع المناطق</option>
            <option value="muscat">مسقط</option>
            <option value="bausher">بوشر</option>
            <option value="seeb">السيب</option>
            <option value="salalah">صلالة</option>
            <option value="sohar">صحار</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            السعر
          </label>
          <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
            <option value="">أي سعر</option>
            <option value="0-50000">أقل من 50,000 ر.ع</option>
            <option value="50000-100000">50,000 - 100,000 ر.ع</option>
            <option value="100000-200000">100,000 - 200,000 ر.ع</option>
            <option value="200000+">أكثر من 200,000 ر.ع</option>
          </select>
        </div>

        {/* Search Button */}
        <div className="flex items-end">
          <Button variant="primary" className="w-full" icon={<Search className="w-5 h-5" />}>
            بحث
          </Button>
        </div>
      </div>

      {/* Toggle Advanced Filters */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="flex items-center gap-2 mt-4 text-body-sm text-gold-500 hover:text-gold-600 font-medium transition-colors"
      >
        <SlidersHorizontal className="w-4 h-4" />
        {showFilters ? "إخفاء الفلاتر المتقدمة" : "فلاتر متقدمة"}
      </button>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-dark-100">
          <div>
            <label className="block text-body-sm font-medium text-dark-500 mb-2">
              غرف النوم
            </label>
            <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
              <option value="">أي عدد</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
          </div>
          <div>
            <label className="block text-body-sm font-medium text-dark-500 mb-2">
              المساحة (م²)
            </label>
            <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
              <option value="">أي مساحة</option>
              <option value="0-100">أقل من 100</option>
              <option value="100-200">100 - 200</option>
              <option value="200-500">200 - 500</option>
              <option value="500+">أكثر من 500</option>
            </select>
          </div>
          <div>
            <label className="block text-body-sm font-medium text-dark-500 mb-2">
              الترتيب
            </label>
            <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
              <option value="newest">الأحدث</option>
              <option value="price-asc">السعر: من الأقل</option>
              <option value="price-desc">السعر: من الأعلى</option>
              <option value="popular">الأكثر مشاهدة</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="flex items-center gap-2 text-body-sm text-error hover:text-red-600 font-medium">
              <X className="w-4 h-4" />
              مسح الفلاتر
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
