export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#080b14] text-white">
      <div className="w-12 h-12 border-4 border-emerald-400/20 border-t-emerald-400 rounded-full animate-spin"></div>

      <h2 className="text-xl font-bold mt-6">
        TikSaver
      </h2>

      <p className="text-gray-400 mt-2">
        Loading, please wait...
      </p>
    </div>
  );
}