import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-primary text-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-5 py-8 sm:flex-row sm:items-center lg:py-10">
          {/* Heading */}
          <h2 className="text-3xl font-extrabold tracking-[-0.05em] md:text-4xl lg:text-5xl">
            Let’s connect
          </h2>

          {/* Email */}
          <a
            href="mailto:cthao309@gmail.com"
            className="group flex items-center gap-2 text-lg font-semibold tracking-tight hover:underline hover:underline-offset-4 md:text-xl lg:text-2xl"
          >
            cthao309@gmail.com
            <ArrowUpRight
              size={24}
              strokeWidth={2.5}
              className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </Container>
    </footer>
  );
}
