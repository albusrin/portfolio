import Container from "../components/Container";

export default function About() {
  return (
    <section id="about" className="py-24">
      <Container>

        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          About Me
        </h2>

        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            I am the Corps Commander 632nd NROTCU, responsible for personnel and
            organizational systems.
          </p>

          <p>
            I build systems that solve real coordination and communication problems.
          </p>

          <p>
           My direction is to become a systems builder — combining leadership, software engineering, and real-world operational thinking.
          </p>
        </div>

      </Container>
    </section>
  );
}