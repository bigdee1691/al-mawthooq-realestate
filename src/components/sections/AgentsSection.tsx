import { SectionHeading } from "@/components/ui/SectionHeading";
import { AgentCard } from "@/components/ui/AgentCard";
import { agents } from "@/data/mock";

export function AgentsSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="فريقنا المتميز"
          subtitle="فريق من الخبراء العقاريين المحترفين جاهزون لخدمتك"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>
    </section>
  );
}
