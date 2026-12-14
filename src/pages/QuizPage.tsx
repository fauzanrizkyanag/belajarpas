import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";

import { questions } from "../data/questions";

import type { QuizAnswers, QuizOption } from "../types/quiz";

interface QuizPageProps {
  answers: QuizAnswers;
  setAnswers: Dispatch<SetStateAction<QuizAnswers>>;
  onComplete: () => void;
}

export default function QuizPage({
  answers,
  setAnswers,
  onComplete,
}: QuizPageProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const navigate = useNavigate();

  const question = questions[currentQuestion];
  const totalQuestions = questions.length;

  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const selectedAnswer = answers[question.id];

  const handleSelect = (option: QuizOption) => {
    setAnswers((previous) => ({
      ...previous,
      [question.id]: option,
    }));
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  const handleNext = () => {
    if (!selectedAnswer) return;

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      onComplete();
      navigate("/user-form");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="mb-8 flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-indigo-600"
          >
            <ArrowLeft size={18} />
            Kembali ke beranda
          </button>

          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-indigo-600">
              KUIS GAYA BELAJAR
            </span>

            <span className="text-sm font-medium text-slate-500">
              {currentQuestion + 1} dari {totalQuestions}
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="h-2 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuenow={currentQuestion + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label="Progres kuis"
          >
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-3 text-xs text-slate-400">
            {Math.round(progress)}% selesai
          </p>
        </div>

        {/* Question Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="mb-6">
            <span className="mb-3 inline-flex rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
              PERTANYAAN {currentQuestion + 1}
            </span>

            <h1 className="text-2xl font-bold leading-relaxed text-slate-900 md:text-3xl">
              {question.question}
            </h1>

            <p className="mt-3 text-sm text-slate-500">
              Pilih satu jawaban yang paling menggambarkan dirimu.
            </p>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer?.id === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleSelect(option)}
                  aria-pressed={isSelected}
                  className={`flex min-h-16 w-full items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 ring-2 ring-indigo-100"
                      : "border-slate-200 bg-white hover:border-indigo-300 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  <span
                    className={`flex-1 text-sm font-medium md:text-base ${
                      isSelected ? "text-indigo-900" : "text-slate-700"
                    }`}
                  >
                    {option.label}
                  </span>

                  {isSelected && (
                    <Check size={20} className="shrink-0 text-indigo-600" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation */}
          <div className="mt-10 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="secondary"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
            >
              <ArrowLeft size={18} />
              Sebelumnya
            </Button>

            <Button onClick={handleNext} disabled={!selectedAnswer}>
              {currentQuestion === totalQuestions - 1
                ? "Lanjut Isi Data"
                : "Berikutnya"}

              <ArrowRight size={18} />
            </Button>
          </div>
        </div>

        {/* Footer Info */}
        <p className="mt-6 text-center text-sm text-slate-400">
          Jawabanmu tersimpan sementara selama sesi kuis.
        </p>
      </main>
    </div>
  );
}
