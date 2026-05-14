const topics = [
  { title: "Best customer support AI workflows for regulated teams", aeo: 9.1, buyer: 8.7, difficulty: 6.2 },
  { title: "How to evaluate RAG quality before buying a larger model", aeo: 9.4, buyer: 9.0, difficulty: 5.8 },
  { title: "AI agent vs chatbot: what changes in enterprise support", aeo: 8.5, buyer: 8.3, difficulty: 7.1 }
];

export default function StrategyPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Topic opportunity board</h1>
      <p className="mt-3 text-slate-300">Prioritize topics by AEO opportunity, buyer relevance, and difficulty before opening the article wizard.</p>
      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.04] text-slate-400"><tr><th className="p-4">Topic</th><th>AEO</th><th>Buyer</th><th>Difficulty</th></tr></thead>
          <tbody>{topics.map((topic) => <tr key={topic.title} className="border-t border-white/10"><td className="p-4 font-medium">{topic.title}</td><td>{topic.aeo}</td><td>{topic.buyer}</td><td>{topic.difficulty}</td></tr>)}</tbody>
        </table>
      </div>
    </main>
  );
}
