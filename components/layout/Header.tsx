export default function Header() {
  return (
    <header className="w-full h-16 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-bold text-white">
          Libya Market Intelligence OS
        </h1>

        <p className="text-sm text-slate-400">
          Enterprise AI Platform
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">
          E
        </div>
      </div>
    </header>
  );
}
