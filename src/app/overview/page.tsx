import Container from "@/components/Container";
import InfoCard from "@/components/InfoCard";
import SectionHeader from "@/components/SectionHeader";
import { OVERVIEW_HIGHLIGHTS, ROLE_CARDS } from "@/content/site";
import { AI_HISTORY } from "@/content/history";

export default function OverviewPage() {
  return (
    <div className="space-y-16 py-16">
      <Container className="space-y-6">
        <SectionHeader
          title="AI in modern work"
          subtitle="Learn where AI creates value, and how to use it responsibly."
        />
        <p className="text-lg text-slate-600">
          This section introduces AI as a practical tool. You will learn how AI
          augments work, the difference between automation and assistance, and
          how to build safe workflows with human review.
        </p>
      </Container>

      <Container className="space-y-8">
        <SectionHeader
          title="Role-based workflows"
          subtitle="Start with workflows that map to your daily tasks."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {ROLE_CARDS.map((role) => (
            <InfoCard
              key={role.role}
              title={role.title}
              description={role.summary}
              footer={
                <ul className="text-xs text-slate-500">
                  {role.examples.map((example) => (
                    <li key={example}>• {example}</li>
                  ))}
                </ul>
              }
            />
          ))}
        </div>
      </Container>

      <Container className="space-y-8">
        <SectionHeader
          title="Core highlights"
          subtitle="The essentials you need before using AI in production workflows."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {OVERVIEW_HIGHLIGHTS.map((item) => (
            <InfoCard
              key={item.id}
              title={item.title}
              description={item.summary}
            />
          ))}
        </div>
      </Container>

      <Container className="space-y-8">
        <SectionHeader
          title="A short history of modern AI"
          subtitle="Key moments that shaped today’s AI tools."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {AI_HISTORY.map((event) => (
            <div
              key={event.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {event.year}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">
                {event.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{event.summary}</p>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
