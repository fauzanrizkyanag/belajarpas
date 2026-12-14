import {
  ArrowRight,
  Eye,
  Headphones,
  Hand,
  BookOpen,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";

const styles = [
  {
    title: "Visual",
    description: "Belajar melalui gambar, diagram, dan warna.",
    icon: Eye,
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    title: "Auditori",
    description: "Belajar melalui suara, diskusi, dan penjelasan.",
    icon: Headphones,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Kinestetik",
    description: "Belajar melalui praktik dan pengalaman langsung.",
    icon: Hand,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
              <BookOpen size={16} />
              Kenali cara belajarmu
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Temukan Cara Belajar
              <span className="text-indigo-600"> yang Pas Buatmu!</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
              Setiap orang punya cara belajar yang berbeda. Yuk, kenali
              kecenderungan gaya belajarmu melalui kuis singkat dan temukan tips
              belajar yang sesuai!
            </p>

            <div className="mt-8">
              <Button
                onClick={() => {
                  window.location.href = "/quiz";
                }}
              >
                Mulai Kuis
                <ArrowRight size={18} />
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />8
                pertanyaan
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Gratis
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-600" />
                Hanya 2–3 menit
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-6">
              <span className="text-sm font-semibold text-indigo-600">
                KENALI GAYA BELAJARMU
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900">
                Ada 3 kecenderungan gaya belajar
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Temukan preferensi belajar yang paling menggambarkan dirimu.
              </p>
            </div>

            <div className="space-y-4">
              {styles.map((style) => {
                const Icon = style.icon;

                return (
                  <div
                    key={style.title}
                    className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4"
                  >
                    <div className={`rounded-xl p-3 ${style.color}`}>
                      <Icon size={24} />
                    </div>

                    <div>
                      <h3 className="font-bold text-slate-800">
                        {style.title}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {style.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl bg-indigo-50 p-4 text-sm leading-relaxed text-indigo-800">
              Tidak ada gaya belajar yang lebih baik dari yang lain. Kenali
              preferensimu dan eksplorasi cara belajar yang beragam!
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        © 2026 BelajarPas. Belajar lebih baik, mulai dari mengenal diri.
      </footer>
    </div>
  );
}
