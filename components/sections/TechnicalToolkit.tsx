import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ToolkitCard from "@/components/ui/ToolkitCard";

import { toolkit } from "@/data/toolkit";

export default function TechnicalToolkit() {
  return (
    <section id="toolkit">
      <Container>
        <div className="py-10 lg:py-12">
          <SectionHeading number="03" title="Technical Toolkit" />

          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:gap-x-20">
            {toolkit.map((category) => (
              <div
                key={category.id}
                className="border-b border-border py-7 first:pt-0 last:border-b-0 md:nth-2:pt-0 md:nth-last-2:border-b-0"
              >
                <ToolkitCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
