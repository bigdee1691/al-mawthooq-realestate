"use client";

import { useState } from "react";
import { Button } from "./Button";
import { Send } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-heading-3 font-bold text-dark mb-2">تم إرسال رسالتك بنجاح</h3>
        <p className="text-dark-400">سيتواصل معك فريقنا في أقرب وقت ممكن</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-body-sm font-medium text-dark-500 mb-2">
          الاسم الكامل <span className="text-error">*</span>
        </label>
        <input
          type="text"
          required
          placeholder="أدخل اسمك الكامل"
          className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body text-dark placeholder:text-dark-300 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            رقم الهاتف <span className="text-error">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="+968 XXXX XXXX"
            dir="ltr"
            className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body text-dark placeholder:text-dark-300 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors text-left"
          />
        </div>
        <div>
          <label className="block text-body-sm font-medium text-dark-500 mb-2">
            البريد الإلكتروني
          </label>
          <input
            type="email"
            placeholder="email@example.com"
            dir="ltr"
            className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body text-dark placeholder:text-dark-300 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors text-left"
          />
        </div>
      </div>

      <div>
        <label className="block text-body-sm font-medium text-dark-500 mb-2">
          نوع الاهتمام
        </label>
        <select className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body text-dark focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors appearance-none">
          <option value="">اختر نوع الاهتمام</option>
          <option value="buy">شراء عقار</option>
          <option value="rent">استئجار عقار</option>
          <option value="sell">بيع عقار</option>
          <option value="manage">إدارة مبنى</option>
          <option value="other">أخرى</option>
        </select>
      </div>

      <div>
        <label className="block text-body-sm font-medium text-dark-500 mb-2">
          الرسالة <span className="text-error">*</span>
        </label>
        <textarea
          required
          rows={4}
          placeholder="اكتب رسالتك هنا..."
          className="w-full bg-dark-50 border border-dark-100 rounded-md px-4 py-3.5 text-body text-dark placeholder:text-dark-300 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-colors resize-none"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        isLoading={isSubmitting}
        icon={<Send className="w-5 h-5" />}
      >
        إرسال الرسالة
      </Button>
    </form>
  );
}
