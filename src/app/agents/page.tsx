import type { Metadata } from "next";
import { AgentCard } from "@/components/ui/AgentCard";
import { agents } from "@/data/mock";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "فريقنا | الموثوق للعقارات",
  description: "تعرف على فريق الموثوق للعقارات من الخبراء العقاريين المحترفين",
};

export default function AgentsPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            فريقنا
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-body-lg text-white/70">
            فريق من الخبراء العقاريين المحترفين جاهزون لخدمتك
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
