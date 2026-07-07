const navItems = ['Dashboard', 'Wallet', 'Transactions', 'Mining', 'Explorer', 'Network', 'Settings'];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-forge-red">BlockForge</p>
            <h1 className="text-2xl font-black text-black">Visual Blockchain Engine</h1>
          </div>
          <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">Part 1</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => onNavigate(item)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                activePage === item
                  ? 'bg-black text-white shadow-lg shadow-slate-200'
                  : 'bg-slate-100 text-slate-700 hover:bg-red-50 hover:text-forge-red'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
