"use client";

import { Button } from "@/components/ui/Button";
import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <section className="relative z-20 -mt-12 mb-0">
      <div className="container-custom">
        <div className="bg-white rounded-xl shadow-xl p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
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
              </select>
            </div>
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
              </select>
            </div>
            <div>
              <label className="block text-body-sm font-medium text-dark-500 mb-2">
                السعر
              </label>
              <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-3 py-3 text-body-sm focus:outline-none focus:border-gold-500 transition-colors">
                <option value="">أي سعر</option>
                <option value="0-50000">أقل من 50,000 ر.ع</option>
                <option value="50000-100000">50 - 100 ألف ر.ع</option>
                <option value="100000-200000">100 - 200 ألف ر.ع</option>
                <option value="200000+">أكثر من 200 ألف ر.ع</option>
              </select>
            </div>
            <div className="flex items-end">
              <Button variant="primary" className="w-full" size="md" icon={<Search className="w-5 h-5" />}>
                بحث
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
