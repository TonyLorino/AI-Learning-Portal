type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ title, subtitle }: Props) {
  return (
    <div className="space-y-3">
      <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="text-base text-slate-600">{subtitle}</p>}
    </div>
  );
}
