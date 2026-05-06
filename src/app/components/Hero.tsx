import Container from "./Container";

export default function Hero() {
  return (
    <section id="home" className="flex flex-col items-center justify-center text-center min-h-[80vh]">
      <Container>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Hi, I’m Albusrin Abdulnajil
        </h1>

        <p className="mt-4 text-lg md:text-xl text-gray-600">
          Corps Commander, 632nd NROTCU | Builder of Command Systems | Aspiring Full-Stack Developer
        </p>

        <div className="mt-6 text-sm text-gray-500">
          React • Next.js • Firebase • System Design
        </div>
      </Container>
    </section>
  );
}