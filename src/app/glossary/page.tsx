import Container from "@/components/Container";
import GlossarySearch from "@/components/GlossarySearch";
import SectionHeader from "@/components/SectionHeader";
import { GLOSSARY_TERMS } from "@/content/glossary";

export default function GlossaryPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          title="Glossary"
          subtitle="Clear definitions and why each term matters in business."
        />
        <GlossarySearch terms={GLOSSARY_TERMS} />
      </Container>
    </div>
  );
}
