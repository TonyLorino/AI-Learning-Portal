import Container from "@/components/Container";
import InfoCard from "@/components/InfoCard";
import SectionHeader from "@/components/SectionHeader";
import { EXPERT_TOPICS } from "@/content/expert";

export default function ExpertPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          title="Expert learning"
          subtitle="Architecture, agent systems, and program-level strategy."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {EXPERT_TOPICS.map((topic) => (
            <InfoCard
              key={topic.title}
              title={topic.title}
              description={topic.summary}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
