export default function Loader({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] w-full py-16">
      <div className="relative">
        <div className="w-14 h-14 rounded-full border-4 border-brand-100" />
        <div className="w-14 h-14 rounded-full border-4 border-transparent border-t-brand-600 animate-spin absolute inset-0" />
      </div>
      <p className="mt-4 text-sm text-slate-500 font-medium">{message}</p>
    </div>
  );
}
