export default function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <section className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          FairPlay Research Logger
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Phase 1 Baseline Data Collection
        </h1>

        <p className="mt-3 text-gray-600">
          Solo admin tool for recording natural pickleball court usage without
          interrupting players.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-2xl font-bold text-gray-900">3</p>
            <p className="text-sm text-gray-500">Courts</p>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-2xl font-bold text-gray-900">Baseline</p>
            <p className="text-sm text-gray-500">Research phase</p>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-2xl font-bold text-gray-900">Manual</p>
            <p className="text-sm text-gray-500">Observer entry</p>
          </div>
        </div>

        <button
          type="button"
          className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Start Building Logger
        </button>
      </section>
    </main>
  );
}
