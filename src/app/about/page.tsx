import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsSection } from "@/components/sections/StatsSection";
import { AgentsSection } from "@/components/sections/AgentsSection";
import { CTABanner } from "@/components/sections/CTABanner";
import { Shield, Eye, Heart, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "من نحن | الموثوق للعقارات",
  description: "تعرف على الموثوق للعقارات - شريكك الموثوق في سوق العقارات العُماني",
};

const values = [
  {
    icon: Shield,
    title: "الأمانة",
    description: "نلتزم بأعلى معايير النزاهة والشفافية في جميع تعاملاتنا",
  },
  {
    icon: Eye,
    title: "الشفافية",
    description: "نؤمن بالوضوح التام في كل خطوة من خطوات التعامل مع عملائنا",
  },
  {
    icon: Heart,
    title: "الاهتمام",
    description: "نضع احتياجات عملائنا في المقام الأول ونسعى لتحقيق أهدافهم",
  },
  {
    icon: Award,
    title: "التميز",
    description: "نسعى دائماً لتقديم أفضل خدمة عقارية ممكنة بمعايير عالمية",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
              من نحن
            </h1>
            <div className="accent-line mb-6" />
            <p className="text-body-lg text-white/70 leading-relaxed">
              الموثوق للعقارات — شريكك الأمين في رحلة البحث عن العقار المثالي في سلطنة عُمان
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-heading-1 max-md:text-heading-2 font-bold text-dark mb-4">
                قصتنا
              </h2>
              <div className="accent-line mb-6" />
              <div className="space-y-4 text-body text-dark-500 leading-relaxed">
                <p>
                  بدأت رحلة الموثوق للعقارات من قلب سلطنة عُمان برؤية واضحة:
                  تقديم خدمات عقارية تتسم بالشفافية والأمانة والاحترافية العالية.
                </p>
                <p>
                  على مدى أكثر من عشر سنوات، بنينا سمعة قوية في السوق العقاري
                  العُماني من خلال التزامنا بتقديم أفضل الخيارات لعملائنا سواء
                  في البيع أو الشراء أو التأجير.
                </p>
                <p>
                  فريقنا من الخبراء العقاريين المحترفين يعمل بشغف لمساعدتك في
                  إيجاد العقار الذي يناسب احتياجاتك وميزانيتك، مع ضمان تجربة
                  سلسة وآمنة في كل خطوة.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-dark-100 to-dark-50 rounded-xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center text-dark-300">
                <div className="w-20 h-20 bg-gold-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-heading-1 font-bold text-gold-500">م</span>
                </div>
                <p className="text-body-sm">الموثوق للعقارات</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-offwhite">
        <div className="container-custom">
          <SectionHeading
            title="قيمنا"
            subtitle="المبادئ التي نعمل بها كل يوم لتقديم أفضل خدمة لعملائنا"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => (
              <div key={i} className="bg-white rounded-lg p-8 text-center">
                <div className="w-14 h-14 mx-auto mb-4 bg-gold-50 rounded-full flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-gold-500" />
                </div>
                <h3 className="text-heading-4 font-semibold text-dark mb-2">{value.title}</h3>
                <p className="text-body-sm text-dark-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <AgentsSection />
      <CTABanner />
    </>
  );
}
