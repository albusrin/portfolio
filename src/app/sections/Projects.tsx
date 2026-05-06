import Container from "../components/Container";

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <Container>

        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* ROTC Command System */}
       <h3 className="text-xl font-semibold text-gray-900">
            ROTC Command System
            </h3>

            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
           A real operational system built to replace manual ROTC reporting and fragmented communication with a centralized digital command structure.</p>

            <div className="mt-4 space-y-2 text-sm text-gray-600">
            <p>
                <span className="font-semibold text-gray-800">Problem:</span> Manual coordination,
                slow reporting, and lack of centralized structure.
            </p>

            <p>
                <span className="font-semibold text-gray-800">Solution:</span> Built a Firebase-powered
                system with role-based access, real-time updates, and structured command flow.
            </p>

            <p>
                <span className="font-semibold text-gray-800">Stack:</span> React, Firebase,
                Firestore, Role-based Auth
            </p>
            </div>

          <div className="border border-gray-200 rounded-xl p-6 opacity-70">
            More Projects Coming Soon
          </div>
        </div>

      </Container>
    </section>
  );
}