import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/data/mock";

export function ServicesSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="خدماتنا"
          subtitle="نقدم مجموعة متكاملة من الخدمات العقارية لتلبية جميع احتياجاتك"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
