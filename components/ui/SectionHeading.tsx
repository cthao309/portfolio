interface SectionHeadingProps {
  number: string;
  title: string;
}

export default function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-center gap-3 md:mb-8 md:gap-4">
      <span className="shrink-0 text-xl font-bold tracking-tight text-primary md:text-3xl">
        {number}
      </span>

      <h2 className="text-[clamp(1.4rem,6.5vw,1.875rem)] font-extrabold tracking-[-0.05em] md:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}
