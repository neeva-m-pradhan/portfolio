export default function WritingsLoading() {
  return (
    <div className="pt-[var(--nav-height)] animate-pulse">
      <div
        className="py-24"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #1C2C1D 60%, #0A1200 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="h-3 w-24 bg-[#8B7500]/30 rounded mx-auto" />
          <div className="h-10 w-3/4 bg-white/10 rounded mx-auto" />
          <div className="h-5 w-2/3 bg-white/5 rounded mx-auto" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#E8D5B7] p-6 space-y-3">
              <div className="h-40 bg-[#F0EAD8] rounded-xl" />
              <div className="h-3 w-1/3 bg-[#E8D5B7] rounded" />
              <div className="h-5 w-full bg-[#E8D5B7] rounded" />
              <div className="h-4 w-5/6 bg-[#F0EAD8] rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
