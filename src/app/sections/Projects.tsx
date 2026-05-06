import Container from "../components/Container";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <Container>

        <h2 className="text-3xl font-bold text-gray-900 mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* ROTC Command System */}
          <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-gray-900">
              ROTC Command System
            </h3>

            <p className="mt-2 text-gray-600 text-sm">
              A Firebase-powered command and reporting system for ROTC operations.
            </p>

            <div className="mt-4 text-xs text-gray-500">
              React • Firebase • Firestore
            </div>
          </div>

          <div className="border border-gray-200 rounded-xl p-6 opacity-70">
            More Projects Coming Soon
          </div>
        </div>

      </Container>
    </section>
  );
}