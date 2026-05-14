import Link from "next/link";
import { MetricCard } from "@/components/MetricCard";
import { WorkflowStepper } from "@/components/WorkflowStepper";
import { ReportPanel } from "@/components/ReportPanel";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-mint">AEO Content OS</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Build articles that answer engines can cite and buyers can trust.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Move from approved company memory to intent research, mandatory research packets, sharp angles, custom outlines, drafts, redundancy checks, AEO scoring, fact checking, and distribution assets.
            </p>
          </div>
          <div className="rounded-2xl border border-signal/30 bg-signal/10 p-5">
            <p className="text-sm text-slate-300">MVP guardrail</p>
            <p className="mt-2 text-2xl font-semibold text-white">Writer locked until packet + outline approval</p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <WorkflowStepper />
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-4">
        <MetricCard label="Research packet" value="Required" detail="No draft can start from an empty brief or unapproved source packet." />
        <MetricCard label="Article memory" value="Core" detail="Hooks, claims, CTAs, examples, frameworks, and stats are stored for reuse prevention." />
        <MetricCard label="AEO checks" value="13" detail="Direct answer, extractability, entities, schema, FAQs, snippets, and citation likelihood." />
        <MetricCard label="Agents" value="16" detail="Strategy, research, angle, outline, writing, editing, scoring, distribution, and performance." />
      </section>

      <section className="mt-8 grid gap-4 lg:grid-cols-3">
        <ReportPanel title="Redundancy" score={8.4} findings={["Cross-article hook collision detected", "Two sections repeat the same buyer-risk claim", "CTA differs from prior memory records"]} />
        <ReportPanel title="Originality" score={7.8} findings={["Angle is differentiated", "Section 4 needs a more surprising example", "Evidence quality is strong enough for publish review"]} />
        <ReportPanel title="AEO" score={8.6} findings={["Direct answer block is extractable", "Add one comparison table", "FAQ covers decision-stage questions"]} />
      </section>

      <nav className="mt-8 flex flex-wrap gap-3 text-sm">
        <Link className="rounded-full bg-white px-4 py-2 font-medium text-slate-950" href="/companies">Company profiles</Link>
        <Link className="rounded-full border border-white/10 px-4 py-2 text-slate-200" href="/strategy">Strategy board</Link>
        <Link className="rounded-full border border-white/10 px-4 py-2 text-slate-200" href="/articles">Article wizard</Link>
        <Link className="rounded-full border border-white/10 px-4 py-2 text-slate-200" href="/memory">Memory library</Link>
        <Link className="rounded-full border border-white/10 px-4 py-2 text-slate-200" href="/performance">Performance</Link>
      </nav>
    </main>
  );
}
