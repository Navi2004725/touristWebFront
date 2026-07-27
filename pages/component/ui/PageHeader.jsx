export default function PageHeader({ title, subtitle, children, light = false }) {
  return (
    <div className={`py-10 md:py-14 px-4 sm:px-6 lg:px-8 ${light ? "bg-white border-b border-slate-100" : "bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 text-white"}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight ${light ? "text-slate-900" : ""}`}>{title}</h1>
        {subtitle && <p className={`mt-3 text-lg max-w-2xl ${light ? "text-slate-600" : "text-brand-100"}`}>{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </div>
  );
}
