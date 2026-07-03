import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-slate-950 text-white min-h-screen">

        <section className="max-w-7xl mx-auto px-6 py-24">

          <h1 className="text-6xl font-bold leading-tight">
            Crack SSC Exams
            <br />
            <span className="text-orange-500">
              With India's Smartest Mock Platform
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl text-slate-300">
            Practice SSC CGL, CHSL, MTS, CPO, GD and other Government exams
            with bilingual mock tests, detailed analysis and video solutions.
          </p>

          <div className="mt-10 flex gap-4">

            <button className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-semibold">
              Start Free Mock
            </button>

            <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
              Previous Year Papers
            </button>

          </div>

        </section>

      </main>
    </>
  );
}