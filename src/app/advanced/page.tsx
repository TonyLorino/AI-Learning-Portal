import Container from "@/components/Container";
import InfoCard from "@/components/InfoCard";
import SectionHeader from "@/components/SectionHeader";
import { ADVANCED_TOPICS } from "@/content/advanced";

export default function AdvancedPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          title="Advanced learning"
          subtitle="Deepen your skills with evaluation, RAG, and governance."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {ADVANCED_TOPICS.map((topic) => (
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
