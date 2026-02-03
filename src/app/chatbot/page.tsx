import Container from "@/components/Container";
import ChatbotPanel from "@/components/ChatbotPanel";
import SectionHeader from "@/components/SectionHeader";

export default function ChatbotPage() {
  return (
    <div className="py-16">
      <Container className="space-y-8">
        <SectionHeader
          title="AI chatbot"
          subtitle="Ask questions about AI concepts, workflows, and everything on this site."
        />
        <ChatbotPanel />
      </Container>
    </div>
  );
}
