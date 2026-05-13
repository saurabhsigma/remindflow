export function DashboardHeader({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8">
      <p className="text-sm uppercase tracking-[0.25em] text-muted">Workspace</p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl text-white">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-slate-300">{description}</p>
    </div>
  );
}
