export default function AppLoading() {
  return (
    <div className="space-y-6">
      <div className="h-5 w-28 rounded-full bg-white/8" />
      <div className="h-12 w-72 rounded-2xl bg-white/10" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-28 rounded-[28px] border border-white/8 bg-white/[0.03]"
          />
        ))}
      </div>
    </div>
  );
}
