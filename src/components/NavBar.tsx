import Link from "next/link";
import Container from "@/components/Container";
import { NAV_ITEMS } from "@/content/site";

export default function NavBar() {
  return (
    <div className="border-b border-slate-100 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-5">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          AI Learning Portal
        </Link>
        <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/chatbot"
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Ask the AI
        </Link>
      </Container>
    </div>
  );
}
