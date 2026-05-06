import Container from "../components/Container";

export default function About() {
  return (
    <section id="about" className="py-20">
      <Container>

        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          About Me
        </h2>

        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            I am a ROTC Cadet Officer (S1), responsible for personnel and
            organizational systems.
          </p>

          <p>
            I build systems that solve real coordination and communication problems.
          </p>

          <p>
            My goal is to become a full-stack systems builder combining leadership
            and engineering.
          </p>
        </div>

      </Container>
    </section>
  );
}