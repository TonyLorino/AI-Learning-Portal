import { ReactNode } from "react";

type Props = {
  title: string;
  description: string;
  footer?: ReactNode;
};

export default function InfoCard({ title, description, footer }: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
