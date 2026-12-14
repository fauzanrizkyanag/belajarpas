import { useState, type FormEvent } from "react";
import type { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import { User, Mail, ArrowLeft, ArrowRight } from "lucide-react";

import Navbar from "../components/Navbar";
import Button from "../components/ui/Button";

import type { UserData } from "../types/quiz";

interface UserFormPageProps {
  userData: UserData;
  setUserData: Dispatch<SetStateAction<UserData>>;
  onComplete: () => void;
}

export default function UserFormPage({
  userData,
  setUserData,
  onComplete,
}: UserFormPageProps) {
  const navigate = useNavigate();

  const [name, setName] = useState(userData.name);
  const [email, setEmail] = useState(userData.email);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
  });

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
    };

    if (!name.trim()) {
      newErrors.name = "Nama lengkap wajib diisi.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email wajib diisi.";
    } else if (!emailPattern.test(email.trim())) {
      newErrors.email = "Format email tidak valid.";
    }

    setErrors(newErrors);

    return !newErrors.name && !newErrors.email;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) return;

    setUserData({
      name: name.trim(),
      email: email.trim(),
    });

    onComplete();
    navigate("/result");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="mx-auto max-w-2xl px-6 py-12 md:py-16">
        <button
          onClick={() => navigate("/quiz")}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={18} />
          Kembali ke kuis
        </button>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 md:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <User size={28} />
            </div>

            <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Sedikit Lagi!
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Isi data berikut untuk melihat hasil gaya belajarmu.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Nama lengkap
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Masukkan nama lengkap"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {errors.name && (
                <p className="mt-2 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Alamat email
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nama@email.com"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>

              {errors.email && (
                <p className="mt-2 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-sm leading-relaxed text-indigo-800">
              Data ini hanya digunakan sebagai simulasi pengisian formulir.
              Tidak ada penyimpanan ke database.
            </div>

            <Button type="submit" className="w-full">
              Lihat Hasil Kuis
              <ArrowRight size={18} />
            </Button>
          </form>
        </div>
      </main>
    </div>
  );
}
