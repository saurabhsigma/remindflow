import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  badge,
  title,
  description
}: {
  badge: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <Badge>{badge}</Badge>
      <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-lg text-slate-300">{description}</p>
    </div>
  );
}
