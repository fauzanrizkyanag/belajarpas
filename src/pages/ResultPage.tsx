import { useNavigate } from "react-router-dom";
import {
  Eye,
  Headphones,
  Hand,
  Trophy,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";

import { learningStyleInfo } from "../data/results";
import { calculateResult } from "../utils/scoring";

import type { LearningStyle, QuizAnswers, UserData } from "../types/quiz";

interface ResultPageProps {
  answers: QuizAnswers;
  userData: UserData;
  onRestart: () => void;
}

const styleConfig: Record<
  LearningStyle,
  { icon: typeof Eye; color: string; background: string }
> = {
  visual: {
    icon: Eye,
    color: "text-indigo-600",
    background: "bg-indigo-100",
  },
  auditory: {
    icon: Headphones,
    color: "text-blue-600",
    background: "bg-blue-100",
  },
  kinesthetic: {
    icon: Hand,
    color: "text-purple-600",
    background: "bg-purple-100",
  },
};

const styleOrder: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

export default function ResultPage({
  answers,
  userData,
  onRestart,
}: ResultPageProps) {
  const navigate = useNavigate();

  const result = calculateResult(answers);

  const primaryStyle = result.primaryStyles[0];

  const primaryInfos = result.primaryStyles.map(
    (style) => learningStyleInfo[style],
  );

  const handleRestart = () => {
    onRestart();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <Trophy size={32} />
          </div>

          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Hasil Kuis BelajarPas
          </span>

          <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl md:text-4xl">
            Hebat, {userData.name}!
          </h1>

          <p className="mt-3 text-slate-500">
            Kamu telah menyelesaikan kuis gaya belajar. Berikut hasil
            eksplorasimu.
          </p>
        </div>

        {/* Primary Result */}
        <section className="mb-8 rounded-3xl bg-indigo-600 p-6 text-white shadow-lg shadow-indigo-100 sm:p-8 md:p-10">
          <p className="text-sm font-medium text-indigo-200">
            KECENDERUNGAN UTAMA KAMU
          </p>

          <h2 className="mt-3 text-4xl font-extrabold">
            {result.primaryStyles.length > 1
              ? primaryInfos.map((style) => style.title).join(" & ")
              : primaryInfos[0].title}
          </h2>

          <p className="mt-4 max-w-2xl leading-relaxed text-indigo-100">
            {result.primaryStyles.length > 1
              ? `Kamu memiliki skor tertinggi yang sama pada ${primaryInfos
                  .map((info) => info.title)
                  .join(" dan ")}.`
              : primaryInfos[0].description}
          </p>

          <div className="mt-6 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium">
            {result.scores[primaryStyle]} dari 8 jawaban
          </div>
        </section>

        {/* Score Breakdown */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 md:p-8">
          <h2 className="text-xl font-bold text-slate-900">Rincian Hasilmu</h2>

          <p className="mt-2 text-sm text-slate-500">
            Berikut distribusi jawaban berdasarkan setiap kategori.
          </p>

          <div className="mt-8 space-y-7">
            {styleOrder.map((style) => {
              const config = styleConfig[style];
              const info = learningStyleInfo[style];
              const Icon = config.icon;

              return (
                <div key={style}>
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-xl p-2 ${config.background}`}>
                        <Icon size={20} className={config.color} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800">
                          {info.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {result.scores[style]} jawaban
                        </p>
                      </div>
                    </div>

                    <span className="font-bold text-slate-700">
                      {result.percentages[style]}%
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        style === "visual"
                          ? "bg-indigo-600"
                          : style === "auditory"
                            ? "bg-blue-500"
                            : "bg-purple-500"
                      }`}
                      style={{
                        width: `${result.percentages[style]}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Learning Tips */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
              <Lightbulb size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Tips Belajar untukmu
              </h2>
              <p className="text-sm text-slate-500">
                Coba beberapa kebiasaan berikut.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {primaryInfos
              .flatMap((info) => info.tips)
              .map((tip, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {tip}
                  </p>
                </div>
              ))}
          </div>
        </section>

        {/* Disclaimer */}
        <div className="mb-8 rounded-2xl bg-slate-100 p-5 text-sm leading-relaxed text-slate-600">
          <strong>Perlu diingat:</strong> Hasil ini merupakan gambaran
          preferensi belajar berdasarkan jawabanmu, bukan penilaian kemampuan
          atau diagnosis. Kamu tetap bisa menggunakan kombinasi metode visual,
          auditori, dan kinestetik sesuai kebutuhan materi.
        </div>

        {/* Restart */}
        <div className="flex justify-center">
          <Button onClick={handleRestart}>
            <RotateCcw size={18} />
            Ulangi Kuis
          </Button>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          BelajarPas — Belajar Lebih Baik, Mulai dari Mengenal Diri.
        </p>
      </main>
    </div>
  );
}
