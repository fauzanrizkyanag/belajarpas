import type { LearningStyle } from "../types/quiz";

export const learningStyleInfo: Record<
  LearningStyle,
  {
    title: string;
    description: string;
    tips: string[];
  }
> = {
  visual: {
    title: "Visual",
    description:
      "Kamu cenderung lebih nyaman memahami informasi melalui gambar, diagram, warna, dan representasi visual lainnya.",
    tips: [
      "Gunakan mind map untuk merangkum materi.",
      "Buat catatan dengan warna berbeda untuk setiap topik.",
      "Manfaatkan diagram dan ilustrasi saat memahami konsep.",
      "Gunakan video pembelajaran sebagai pelengkap.",
    ],
  },

  auditory: {
    title: "Auditori",
    description:
      "Kamu cenderung menyukai proses belajar melalui suara, penjelasan lisan, percakapan, dan diskusi.",
    tips: [
      "Coba diskusikan materi dengan teman.",
      "Dengarkan podcast atau rekaman pembelajaran.",
      "Bacakan kembali materi dengan suaramu sendiri.",
      "Jelaskan konsep yang dipelajari kepada orang lain.",
    ],
  },

  kinesthetic: {
    title: "Kinestetik",
    description:
      "Kamu cenderung menyukai proses belajar yang melibatkan aktivitas langsung, praktik, dan pengalaman.",
    tips: [
      "Perbanyak latihan soal dan praktik langsung.",
      "Gunakan simulasi untuk memahami konsep.",
      "Buat proyek kecil berdasarkan materi pelajaran.",
      "Selingi belajar dengan aktivitas dan jeda singkat.",
    ],
  },
};
