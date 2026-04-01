import type { Metadata } from "next";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/mock";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "خدماتنا | الموثوق للعقارات",
  description: "خدمات عقارية متكاملة تشمل البيع والتأجير والوساطة والتسويق وإدارة المباني",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
              خدماتنا
            </h1>
            <div className="accent-line mb-6" />
            <p className="text-body-lg text-white/70 leading-relaxed">
              نقدم مجموعة متكاملة من الخدمات العقارية المصممة لتلبية جميع
              احتياجاتك بأعلى مستويات الاحترافية
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-offwhite">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-heading-1 max-md:text-heading-2 font-bold text-dark mb-4">
              كيف نعمل
            </h2>
            <div className="accent-line mx-auto mb-4" />
            <p className="text-body-lg text-dark-400 max-w-2xl mx-auto">
              خطوات بسيطة للوصول إلى عقارك المثالي
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {[
              { step: "01", title: "تواصل معنا", desc: "اتصل بنا أو أرسل رسالة واتساب وأخبرنا بمتطلباتك" },
              { step: "02", title: "استشارة مجانية", desc: "يقوم فريقنا بفهم احتياجاتك وتقديم أفضل الخيارات" },
              { step: "03", title: "جولة عقارية", desc: "نرتب لك زيارات ميدانية للعقارات المناسبة" },
              { step: "04", title: "إتمام الصفقة", desc: "نتابع معك جميع الإجراءات حتى إتمام الصفقة" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gold-500 rounded-full flex items-center justify-center">
                  <span className="text-heading-3 font-bold text-white font-english">{item.step}</span>
                </div>
                <h3 className="text-heading-4 font-semibold text-dark mb-2">{item.title}</h3>
                <p className="text-body-sm text-dark-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
