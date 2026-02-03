import Container from "@/components/Container";

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <Container className="flex flex-col items-start justify-between gap-6 py-10 text-sm text-slate-500 md:flex-row">
        <div>
          <p className="font-semibold text-slate-700">AI Learning Portal</p>
          <p className="mt-1">
            Friendly, practical guidance for using AI in modern work.
          </p>
        </div>
        <div className="flex gap-6">
          <span>Safety</span>
          <span>Privacy</span>
          <span>Contact</span>
        </div>
      </Container>
    </footer>
  );
}
