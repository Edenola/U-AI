const memoryFields = ["hook", "thesis", "main claims", "frameworks", "metaphors", "examples", "statistics", "sources", "entities", "CTA"];

export default function MemoryPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Content memory library</h1>
      <p className="mt-3 text-slate-300">Store what each article already used so new content can avoid repetition and find white space.</p>
      <div className="mt-8 grid gap-3 md:grid-cols-5">{memoryFields.map((field) => <div key={field} className="rounded-xl border border-white/10 bg-slate-900 p-4 text-sm capitalize">{field}</div>)}</div>
    </main>
  );
}
