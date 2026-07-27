const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-md shadow-brand-600/20",
  secondary: "bg-white text-brand-700 border border-brand-200 hover:bg-brand-50",
  accent: "bg-sunset-500 text-white hover:bg-sunset-600 shadow-md shadow-sunset-500/20",
  danger: "bg-red-500 text-white hover:bg-red-600",
  ghost: "bg-transparent text-brand-700 hover:bg-brand-50",
  dark: "bg-slate-800 text-white hover:bg-slate-900",
};

const sizes = {
  sm: "px-3 py-1.5 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-base rounded-xl",
};

export default function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      {children}
    </button>
  );
}
