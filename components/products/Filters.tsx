export default function Filters() {
  return (
    <div className="flex gap-4 mb-6">
      <select className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white">
        <option>All Categories</option>
        <option>Beauty</option>
        <option>Car</option>
        <option>Home</option>
        <option>Kitchen</option>
      </select>

      <select className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white">
        <option>All Status</option>
        <option>Winning</option>
        <option>Scaling</option>
        <option>Testing</option>
      </select>
    </div>
  );
}