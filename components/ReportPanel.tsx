interface ReportPanelProps {
  title: string;
  score: number;
  findings: string[];
}

export function ReportPanel({ title, score, findings }: ReportPanelProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="rounded-full bg-mint/15 px-3 py-1 text-sm text-mint">{score}/10</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-slate-300">
        {findings.map((finding) => <li key={finding}>• {finding}</li>)}
      </ul>
    </section>
  );
}
