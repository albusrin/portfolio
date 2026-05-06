export default function Projects() {
  return (
    <section id="projects" className="px-6 py-20 max-w-5xl mx-auto">
      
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
            Built with React and Firestore for real-time updates.
          </p>

          <div className="mt-4 text-xs text-gray-500">
            React • Firebase • Firestore • Role-based access
          </div>
        </div>

        {/* Placeholder Project */}
        <div className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition opacity-70">
          <h3 className="text-xl font-semibold text-gray-900">
            More Projects Coming Soon
          </h3>

          <p className="mt-2 text-gray-600 text-sm">
            Additional systems, tools, and experiments will be added here as I build more.
          </p>
        </div>

      </div>

    </section>
  );
}