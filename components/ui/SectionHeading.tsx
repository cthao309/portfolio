interface SectionHeadingProps {
  number: string;
  title: string;
}

export default function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="text-2xl font-bold tracking-tight text-primary md:text-3xl">
        {number}
      </span>

      <h2 className="text-3xl font-extrabold tracking-[-0.05em] md:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
  );
}
