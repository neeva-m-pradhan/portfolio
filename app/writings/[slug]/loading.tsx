export default function PostLoading() {
  return (
    <div className="pt-[var(--nav-height)] animate-pulse">
      <section
        className="pt-16 pb-12"
        style={{ background: "linear-gradient(160deg, #1A1600 0%, #1C2C1D 70%, #0A1200 100%)" }}
      >
        <div className="max-w-4xl mx-auto px-6 space-y-5">
          <div className="h-3 w-20 bg-[#CBAA20]/20 rounded" />
          <div className="h-3 w-24 bg-white/10 rounded" />
          <div className="h-10 w-3/4 bg-white/10 rounded" />
          <div className="h-5 w-2/3 bg-white/5 rounded" />
          <div className="h-3 w-32 bg-white/5 rounded" />
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-16 space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-4 bg-[#E8D5B7] rounded" style={{ width: `${75 + (i % 3) * 10}%` }} />
        ))}
      </article>
    </div>
  );
}
