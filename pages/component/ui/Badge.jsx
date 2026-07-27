const variants = {
  success: "bg-emerald-100 text-emerald-700 border-emerald-200",
  danger: "bg-red-100 text-red-700 border-red-200",
  warning: "bg-amber-100 text-amber-700 border-amber-200",
  info: "bg-brand-100 text-brand-700 border-brand-200",
  neutral: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function Badge({ children, variant = "neutral", className = "" }) {
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
