import Container from "@/components/ui/Container";

export default function Home() {
  return (
    <main>
      <Container className="py-20">
        <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">
          Charlie Thao
        </h1>

        <h2 className="mt-3 text-2xl font-bold text-primary md:text-4xl">
          Full-Stack Software Engineer
        </h2>

        <p className="mt-4 text-lg text-secondary">San Francisco, CA</p>

        <button
          type="button"
          className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-hover"
        >
          View my work
        </button>
      </Container>
    </main>
  );
}
