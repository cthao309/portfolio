interface SkillBadgeProps {
  skill: string;
}

export default function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <span className="inline-flex items-center justify-center rounded-full border border-foreground/80 px-4 py-1 text-sm font-medium tracking-tight transition-colors duration-200 hover:border-primary hover:bg-surface hover:text-primary">
      {skill}
    </span>
  );
}
