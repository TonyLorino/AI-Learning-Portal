import Link from "next/link";
import Container from "@/components/Container";
import InfoCard from "@/components/InfoCard";
import SectionHeader from "@/components/SectionHeader";
import { LEARNING_PATH, OVERVIEW_HIGHLIGHTS, ROLE_CARDS } from "@/content/site";

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      <section className="bg-white">
        <Container className="grid gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              AI Learning Portal
            </p>
            <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
              Learn how AI fits into modern work, step by step.
            </h1>
            <p className="text-lg text-slate-600">
              Designed for mixed technical audiences, this portal makes AI
              approachable, practical, and safe to use today and in the future.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/overview"
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
              >
                Start with the overview
              </Link>
              <Link
                href="/chatbot"
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
              >
                Ask the chatbot
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-amber-50 p-8 shadow-sm">
            <SectionHeader
              title="Your guided learning path"
              subtitle="Start simple and progress into advanced AI systems."
            />
            <div className="mt-6 space-y-4">
              {LEARNING_PATH.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {step.title}
                  </p>
                  <p className="text-xs text-slate-600">{step.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="space-y-10">
          <SectionHeader
            title="AI for every role"
            subtitle="Practical workflows and examples to help teams adopt AI responsibly."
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
      </section>

      <section>
        <Container className="space-y-10">
          <SectionHeader
            title="What you will learn"
            subtitle="Core concepts, responsible usage, and how to build AI-ready workflows."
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
      </section>
    </div>
  );
}
