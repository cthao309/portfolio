import SkillBadge from "@/components/ui/SkillBadge";
import type { ToolkitCategory } from "@/types/toolkit";

interface ToolkitCardProps {
  category: ToolkitCategory;
}

export default function ToolkitCard({ category }: ToolkitCardProps) {
  const Icon = category.icon;

  return (
    <article className="flex flex-col gap-4">
      {/* Category heading */}
      <div className="flex items-center gap-4">
        <Icon
          size={36}
          strokeWidth={1.8}
          className="shrink-0 text-primary"
          aria-hidden="true"
        />

        <h3 className="text-xl font-bold tracking-[-0.04em] md:text-2xl">
          {category.title}
        </h3>
      </div>

      {/* Technology badges */}
      <div className="flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <SkillBadge key={skill} skill={skill} />
        ))}
      </div>

      {/* Optional development note */}
      {category.note && (
        <p className="text-sm font-medium text-primary italic">
          {category.note}
        </p>
      )}
    </article>
  );
}
