import { CiSearch } from "react-icons/ci";

export default function SearchInput({ placeholder = "Search...", value, onChange, className = "" }) {
  return (
    <div className={`relative w-full max-w-xl ${className}`}>
      <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl pointer-events-none" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition-all"
      />
    </div>
  );
}
