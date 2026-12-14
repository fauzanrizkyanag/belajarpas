import type { QuizQuestion } from "../types/quiz";

export const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Saat mempelajari materi baru, apa yang paling membantumu?",
    options: [
      {
        id: "a",
        label: "Melihat gambar, diagram, atau ilustrasi",
        style: "visual",
      },
      {
        id: "b",
        label: "Mendengarkan penjelasan dari guru",
        style: "auditory",
      },
      {
        id: "c",
        label: "Mencoba langsung materi tersebut",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 2,
    question: "Bagaimana caramu memahami materi yang sulit?",
    options: [
      {
        id: "a",
        label: "Membuat mind map atau rangkuman visual",
        style: "visual",
      },
      { id: "b", label: "Berdiskusi dengan teman", style: "auditory" },
      {
        id: "c",
        label: "Mengerjakan latihan atau praktik",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 3,
    question: "Ketika mengingat informasi penting, kamu cenderung...",
    options: [
      {
        id: "a",
        label: "Mengingat bentuk tulisan atau tampilannya",
        style: "visual",
      },
      {
        id: "b",
        label: "Mengingat suara atau penjelasannya",
        style: "auditory",
      },
      {
        id: "c",
        label: "Mengingat pengalaman saat melakukannya",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 4,
    question: "Apa yang kamu pilih saat belajar menjelang ujian?",
    options: [
      {
        id: "a",
        label: "Membaca catatan dan melihat diagram",
        style: "visual",
      },
      { id: "b", label: "Mendengarkan rekaman materi", style: "auditory" },
      { id: "c", label: "Mengerjakan soal latihan", style: "kinesthetic" },
    ],
  },
  {
    id: 5,
    question:
      "Saat mengikuti pembelajaran di kelas, kamu lebih tertarik pada...",
    options: [
      { id: "a", label: "Slide presentasi yang menarik", style: "visual" },
      {
        id: "b",
        label: "Penjelasan dan diskusi interaktif",
        style: "auditory",
      },
      {
        id: "c",
        label: "Demonstrasi dan kegiatan praktik",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 6,
    question:
      "Ketika mempelajari sesuatu yang benar-benar baru, kamu lebih suka...",
    options: [
      {
        id: "a",
        label: "Melihat contoh berupa gambar atau video",
        style: "visual",
      },
      {
        id: "b",
        label: "Mendengar penjelasan langkah demi langkah",
        style: "auditory",
      },
      {
        id: "c",
        label: "Mencoba sendiri sambil bereksperimen",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 7,
    question: "Bagaimana cara favoritmu mengulang materi pelajaran?",
    options: [
      { id: "a", label: "Membaca ulang catatan berwarna", style: "visual" },
      { id: "b", label: "Menjelaskan materi dengan suara", style: "auditory" },
      { id: "c", label: "Membuat simulasi atau latihan", style: "kinesthetic" },
    ],
  },
  {
    id: 8,
    question:
      "Dalam tugas kelompok, kontribusi yang paling kamu sukai adalah...",
    options: [
      {
        id: "a",
        label: "Membuat desain, poster, atau presentasi",
        style: "visual",
      },
      { id: "b", label: "Menyampaikan ide dan berdiskusi", style: "auditory" },
      {
        id: "c",
        label: "Membuat prototipe atau demonstrasi",
        style: "kinesthetic",
      },
    ],
  },
];
