import Container from "@/components/Container";
import SectionHeader from "@/components/SectionHeader";
import VideoGrid from "@/components/VideoGrid";

export default function LearningPathPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          title="YouTube learning path"
          subtitle="Curated videos from beginner to expert levels."
        />
        <VideoGrid />
      </Container>
    </div>
  );
}
