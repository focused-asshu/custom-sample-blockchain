import StatCard from '../components/StatCard.jsx';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-white via-red-50 to-sky-50 p-6 shadow-sm ring-1 ring-slate-200">
        <p className="font-bold text-forge-red">Hackathon build foundation</p>
        <h2 className="mt-2 text-4xl font-black tracking-tight text-black">BlockForge Dashboard</h2>
        <p className="mt-3 max-w-2xl text-slate-600">
          A clean visual control center for the blockchain simulator. Core blockchain logic arrives in later parts.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Blocks" value="0" />
        <StatCard label="Pending Tx" value="0" accent="sky" />
        <StatCard label="Peers" value="0" />
        <StatCard label="Difficulty" value="--" accent="sky" />
      </section>
    </div>
  );
}
