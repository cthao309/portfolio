import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Container from "@/components/ui/Container";

export default function Hero() {
  return (
    <section id="home">
      <Container>
        <div className="grid items-center gap-8 border-b border-border pt-6 pb-12 md:grid-cols-[1.15fr_1fr] md:gap-5 lg:pt-10 lg:pb-16">
          {/* Left content */}
          <div className="relative z-10">
            {/* Location */}
            <div className="mb-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />

              <span className="text-base font-medium">San Francisco, CA</span>
            </div>

            {/* Name */}
            <h1 className="text-[clamp(2rem,10vw,3rem)] leading-none font-extrabold tracking-[-0.065em] sm:text-6xl md:text-[6vw] xl:text-[78px]">
              Charlie C. Thao
            </h1>

            {/* Job title */}
            <h2 className="mt-2 text-[clamp(1rem,4.8vw,1.5rem)] leading-tight font-bold tracking-[-0.04em] text-primary md:text-[2.55vw] xl:text-[32px]">
              Full-Stack Software Engineer
            </h2>

            {/* Introduction */}
            <p className="mt-3 max-w-[490px] text-base leading-[1.5] tracking-[-0.02em] md:text-lg md:leading-[1.4] lg:text-[22px]">
              I specialize in building internal tools and AI-powered
              applications that simplify workflows, improve productivity, and
              help people find information they can trust.
            </p>

            {/* Action buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 md:flex-nowrap md:gap-x-3 lg:gap-x-6">
              <a
                href="#projects"
                className="rounded-lg bg-primary px-4 py-3 text-sm font-semibold whitespace-nowrap text-white hover:bg-primary-hover lg:px-5 lg:text-base"
              >
                View my work
              </a>

              <a
                href="mailto:cthao309@gmail.com"
                className="flex items-center gap-1 text-sm font-semibold whitespace-nowrap hover:text-primary lg:text-base"
              >
                Get in touch
                <ArrowUpRight size={17} strokeWidth={2.5} />
              </a>

              <a
                href="https://www.linkedin.com/in/charlie-thao/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:text-primary lg:text-base"
              >
                <FaLinkedin className="text-xl text-primary lg:text-2xl" />
                LinkedIn
                <ArrowUpRight size={17} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right content */}
          <div className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center">
            {/* Decorative grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `
                  linear-gradient(#c9ded1 1px, transparent 1px),
                  linear-gradient(90deg, #c9ded1 1px, transparent 1px)
                `,
                backgroundSize: "28px 28px",
                maskImage:
                  "radial-gradient(ellipse, black 35%, transparent 75%)",
              }}
            />

            {/* Green circular background */}
            <div
              aria-hidden="true"
              className="absolute h-[85%] w-[85%] rounded-full bg-gradient-to-br from-[#e2f5dc] via-[#d4f1e1] to-[#bcebdc]"
            />

            {/* Decorative orbit */}
            <div
              aria-hidden="true"
              className="absolute h-[43%] w-[105%] -rotate-[30deg] rounded-[100%] border-[1.5px] border-primary"
            >
              <span className="absolute top-[20%] right-[8%] h-3 w-3 rounded-full bg-primary" />
            </div>

            {/* Profile image */}
            <div className="relative z-10 h-[85%] w-[85%] overflow-hidden rounded-full">
              <Image
                src="/images/profile/charlie-thao.png"
                alt="Charlie Thao"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 408px"
                className="object-contain object-bottom scale-[1.35] origin-[50%_15%]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
