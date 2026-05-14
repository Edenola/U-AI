export default function PerformancePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Performance feedback</h1>
      <p className="mt-3 text-slate-300">Track rankings, impressions, clicks, conversions, AI citations, featured snippets, backlinks, engagement, and content decay.</p>
      <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-5">
        <h2 className="font-semibold">Recommended next actions</h2>
        <ul className="mt-4 space-y-2 text-sm text-slate-300">
          <li>• Add a comparison table to pages with high impressions and low snippet capture.</li>
          <li>• Refresh decaying articles with newer statistics and stronger direct-answer blocks.</li>
          <li>• Create supporting articles for clusters with buyer relevance above 8.</li>
        </ul>
      </section>
    </main>
  );
}
