import { DEFAULT_BANNED_PHRASES } from "@/lib/agents/prompts";

export default function CompaniesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Company profile setup</h1>
      <p className="mt-3 text-slate-300">Create the long-term memory that every strategy, research, writing, and review agent must use.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-5">
          <h2 className="font-semibold">Profile fields</h2>
          <div className="mt-4 grid gap-3 text-sm text-slate-300">
            {['Company name','Website','Industry','Product description','Target customers','Positioning','Tone of voice','Preferred CTAs','SMEs','Source materials'].map((item) => <div key={item} className="rounded-xl bg-white/[0.04] p-3">{item}</div>)}
          </div>
        </section>
        <section className="rounded-2xl border border-white/10 bg-slate-900 p-5">
          <h2 className="font-semibold">Default banned phrases</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {DEFAULT_BANNED_PHRASES.map((phrase) => <span key={phrase} className="rounded-full bg-red-500/10 px-3 py-1 text-sm text-red-200">{phrase}</span>)}
          </div>
        </section>
      </div>
    </main>
  );
}
