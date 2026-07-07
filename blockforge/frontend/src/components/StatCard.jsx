export default function StatCard({ label, value, accent = 'red' }) {
  const accentClass = accent === 'sky' ? 'border-sky-400' : 'border-forge-red';

  return (
    <section className={`rounded-2xl border-l-4 ${accentClass} bg-white p-5 shadow-sm ring-1 ring-slate-200`}>
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-black">{value}</p>
    </section>
  );
}
