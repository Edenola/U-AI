import { WorkflowStepper } from "@/components/WorkflowStepper";

export default function ArticlesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Article creation wizard</h1>
      <p className="mt-3 text-slate-300">A gated editorial workflow from approved topic to final article and memory update.</p>
      <div className="mt-8"><WorkflowStepper /></div>
      <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-5">
        <h2 className="font-semibold">Current gate</h2>
        <p className="mt-2 text-slate-300">Draft generation is disabled until the research packet and outline are approved.</p>
      </section>
    </main>
  );
}
