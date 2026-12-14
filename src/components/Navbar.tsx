import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-indigo-600 p-2">
            <BookOpen className="h-5 w-5 text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-slate-900">
            Belajar<span className="text-indigo-600">Pas.</span>
          </span>
        </Link>

        <span className="hidden text-sm font-medium text-slate-500 sm:block">
          Kuis Gaya Belajar
        </span>
      </div>
    </nav>
  );
}
