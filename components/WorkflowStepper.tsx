const steps = ["Profile", "Intent", "Packet", "Angle", "Outline", "Draft", "Review", "Final"];

export function WorkflowStepper() {
  return (
    <ol className="grid gap-3 md:grid-cols-8">
      {steps.map((step, index) => (
        <li key={step} className="rounded-xl border border-white/10 bg-slate-900 p-3">
          <span className="text-xs text-slate-500">0{index + 1}</span>
          <p className="mt-1 text-sm font-medium text-slate-100">{step}</p>
        </li>
      ))}
    </ol>
  );
}
