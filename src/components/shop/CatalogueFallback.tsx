export function CatalogueFallback() {
  return (
    <div className="mx-auto grid min-w-0 max-w-[1440px] gap-8 px-4 py-10 min-[390px]:px-5 md:px-10 lg:grid-cols-[240px_minmax(0,1fr)]" aria-busy="true" aria-live="polite">
      <p className="text-sm text-cocoa">Loading the edit…</p>
      <div className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="aspect-[3/4] bg-beige" />
        ))}
      </div>
    </div>
  );
}
