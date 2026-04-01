import { SectionHeading } from "@/components/ui/SectionHeading";
import { Shield, Building2, Handshake, Tag } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "موثوقية تامة",
    description:
      "نلتزم بالشفافية والأمانة في جميع تعاملاتنا لضمان حقوقك وراحة بالك",
  },
  {
    icon: Building2,
    title: "خبرة واسعة",
    description:
      "أكثر من 10 سنوات من الخبرة في سوق العقارات العُماني مع فريق متخصص",
  },
  {
    icon: Handshake,
    title: "خدمة شخصية",
    description:
      "نقدم لكل عميل خدمة مخصصة تناسب احتياجاته وميزانيته مع متابعة مستمرة",
  },
  {
    icon: Tag,
    title: "أفضل الأسعار",
    description:
      "نضمن لك أفضل الأسعار في السوق مع تقييم عقاري دقيق ومحدث",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-offwhite">
      <div className="container-custom">
        <SectionHeading
          title="لماذا الموثوق للعقارات؟"
          subtitle="نتميز بتقديم خدمات عقارية متكاملة تلبي جميع احتياجاتك"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 text-center transition-all duration-300 hover:shadow-lg group"
            >
              <div className="w-16 h-16 mx-auto mb-5 bg-gold-50 rounded-full flex items-center justify-center group-hover:bg-gold-500 transition-colors">
                <feature.icon className="w-8 h-8 text-gold-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-heading-4 font-semibold text-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-body-sm text-dark-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
