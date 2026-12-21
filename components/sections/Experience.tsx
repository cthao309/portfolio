import { MessagesSquare } from "lucide-react";
import { SiSquare } from "react-icons/si";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { experiences } from "@/data/experience";

function CompanyLogo({ id }: { id: string }) {
  switch (id) {
    case "askwithin":
      return (
        <MessagesSquare size={42} strokeWidth={2} className="text-primary" />
      );

    case "square":
      return <SiSquare className="text-[42px] text-black" />;

    case "tlm":
      return (
        <span className="text-2xl font-black tracking-[-0.08em]">TLM</span>
      );

    default:
      return null;
  }
}

export default function Experience() {
  return (
    <section id="experience">
      <Container>
        <div className="border-b border-border py-10 lg:py-12">
          <SectionHeading number="01" title="Experience" />

          <div className="divide-y divide-border">
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="grid grid-cols-[55px_1fr] items-start gap-x-5 gap-y-3 py-6 first:pt-0 last:pb-0 md:grid-cols-[70px_28%_1fr] md:gap-x-6 lg:grid-cols-[90px_28%_1fr]"
              >
                {/* Company logo */}
                <div className="flex items-center justify-center pt-1">
                  <CompanyLogo id={experience.id} />
                </div>

                {/* Company name and employment period */}
                <div>
                  <h3 className="text-xl font-bold tracking-tight md:text-2xl">
                    {experience.company}
                  </h3>

                  {experience.inDevelopment ? (
                    <span className="mt-2 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                      <span className="h-2 w-2 rounded-full bg-amber-500" />

                      {experience.period}
                    </span>
                  ) : (
                    <p className="mt-1 text-base text-foreground">
                      {experience.period}
                    </p>
                  )}
                </div>

                {/* Role and description */}
                <div className="col-span-2 mt-2 md:col-span-1 md:col-start-3 md:mt-0">
                  <h4 className="text-lg leading-tight font-bold tracking-tight lg:text-xl">
                    {experience.role}
                  </h4>

                  <p className="mt-1.5 text-base leading-snug tracking-[-0.015em] lg:text-lg">
                    {experience.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
