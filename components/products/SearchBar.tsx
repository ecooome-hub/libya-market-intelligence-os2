export default function SearchBar() {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="Search products..."
        className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
      />
    </div>
  );
}