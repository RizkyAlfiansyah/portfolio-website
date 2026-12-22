const experiences = [
  {
    role: "Pengembang Frontend",
    company: "Palm Code, Bali, Indonesia",
    period: "Mei 2023 – sekarang",
    highlights: [
      "Membuat dan merawat aplikasi web dengan React.js, Next.js, TypeScript, dan Tailwind CSS.",
      "Mengintegrasikan API LLM, menulis prompt, dan mengolah respons terstruktur untuk mengotomatiskan pekerjaan pengguna.",
      "Membangun antarmuka keuangan ERP untuk membuat faktur, mencatat pengeluaran, menyusun laporan keuangan, dan mengelola transaksi.",
      "Meninjau aksesibilitas desain dan kelayakan teknisnya, lalu bekerja sama dengan tim backend untuk menghubungkan antarmuka ke RESTful API."
    ]
  },
  {
    role: "Pengembang Web Frontend Lepas",
    company: "Airestate, Amerika Serikat (jarak jauh)",
    period: "Maret 2024 – Juni 2024",
    highlights: [
      "Membuat fitur pencarian dan penelusuran properti dengan Next.js dan TypeScript, serta mengelola status pencarian dengan Zustand.",
      "Mengintegrasikan pustaka komponen Webflow ke React dan mengatur tampilannya dengan Tailwind CSS.",
      "Menampilkan daftar properti dari Airtable di peta interaktif Google Maps."
    ]
  },
  {
    role: "Pengembang Web Frontend Lepas",
    company: "Kangean Energy Indonesia Ltd., Jakarta (jarak jauh)",
    period: "Agustus 2023 – Maret 2024",
    highlights: [
      "Menyiapkan frontend ERP dengan React.js, Next.js, TypeScript, dan Tailwind CSS.",
      "Mempelajari cara staf menggunakan setiap halaman sebelum menerapkan desain responsif.",
      "Memeriksa spesifikasi API bersama tim backend dan menghubungkan antarmuka ke data ERP."
    ]
  },
  {
    role: "Pengembang Web Frontend Lepas",
    company: "Accelego Kreasi Digital, Jakarta (jarak jauh)",
    period: "Februari 2023 – April 2023",
    highlights: [
      "Membuat komponen yang bisa dipakai ulang dengan React.js, Next.js, Tailwind CSS, dan Ant Design.",
      "Meninjau desain dan membuat antarmuka inventaris yang responsif.",
      "Memeriksa kesesuaian kontrak API dengan dokumentasi bersama tim backend, lalu mengintegrasikan endpoint."
    ]
  },
  {
    role: "Pengembang Web Frontend",
    company: "PT. Integrasi Inti Sinergi, Jakarta (jarak jauh)",
    period: "April 2022 – April 2023",
    highlights: [
      "Membuat dan merawat aplikasi web dengan React.js, Next.js, dan Sass.",
      "Menata komponen dan gaya tampilan agar tim mudah memperbarui fitur setelah rilis.",
      "Memeriksa spesifikasi API bersama tim backend dan menghubungkan setiap tahap alur pengguna."
    ]
  }
];

const background = [
  {
    id: "teaching",
    label: "Bimbingan",
    title: "Mengajar",
    role: "Instruktur React.js (paruh waktu)",
    company: "Superprof, Makassar (jarak jauh)",
    period: "2022 – 2024",
    text: "Saya membantu siswa menyiapkan proyek React, merancang komponen yang bisa dipakai ulang, dan mencari penyebab masalah dalam tugas mereka. Saya menyesuaikan latihan dengan kemampuan tiap siswa."
  },
  {
    id: "internship",
    label: "Awal karier",
    title: "Magang",
    role: "Peserta Magang Rekayasa Perangkat Lunak",
    company: "Dinas Pendidikan Sulawesi Selatan, Makassar",
    period: "Desember 2019 – Januari 2020",
    text: "Saya membuat aplikasi presensi untuk ponsel dengan Kotlin dan Firebase, memastikan prototipenya memenuhi kebutuhan dinas, lalu memperbaiki masalah sebelum aplikasi digunakan."
  },
  {
    id: "education",
    label: "Gelar",
    title: "Pendidikan",
    role: "Sarjana Teknik Informatika",
    company: "Universitas Hasanuddin, Makassar",
    period: "Agustus 2016 – Juni 2023"
  }
];

export const id = {
  experiences,
  background,
  skip: "Langsung ke isi",
  portrait: "Foto Rizky Alfiansyah",
  career: "Karier",
  current: "Saat ini",
  portfolio: "Portofolio",
  empty: "Belum ada proyek yang dipublikasikan.",
  samples: "Hubungi saya untuk melihat contoh karya",
  code: "Kode",
  activity: "Aktivitas GitHub",
  inquiries: "Kerja sama",
  website: "Situs Rencraft",
  about: "Tentang saya",
  description: "Rizky Alfiansyah, Forward Deployed Engineer di Bali, mengembangkan dan merilis produk AI dengan React, Next.js, dan API LLM.",
  og: "Portofolio Rizky Alfiansyah",
  missing: "Proyek tidak ditemukan",
  missingPage: "Halaman tidak ditemukan",
  explain: "Halaman ini tidak ditemukan. Silakan lihat proyek lain yang sudah saya publikasikan.",
  overview: "Ringkasan",
  challenge: "Tantangan",
  solution: "Solusi dan arsitektur",
  highlights: "Poin penting",
  stack: "Teknologi",
  impact: "Dampak",
  skipProject: "Langsung ke proyek",
  breadcrumb: "Jejak navigasi",
  role: "Peran",
  client: "Klien",
  demo: "Buka demo",
  source: "Kode sumber",
  more: "Proyek lainnya",
  prev: "Proyek sebelumnya",
  next: "Proyek berikutnya",
  hero: "Saya Rizky, tinggal di Bali. Selama 4 tahun lebih, saya membuat aplikasi web dengan React, Next.js, dan TypeScript. Saya juga mengembangkan dan merilis DartClip, aplikasi AI yang memakai LLM untuk mencari bagian menarik dari video panjang.",
  intro: [
    "Saya membuat aplikasi web yang cepat dan memakai ",
    "model bahasa",
    " di dalamnya."
  ],
  paragraphs: [
    "Saya mengembangkan frontend untuk klien dengan React, Next.js, TypeScript, dan Tailwind CSS. Untuk mengotomatiskan tugas rutin, saya menulis prompt, memanggil API LLM, lalu mengolah respons terstruktur. Lewat antarmuka ERP yang saya hubungkan ke REST API, tim keuangan bisa membuat faktur, mencatat pengeluaran, menyusun laporan, dan mengelola transaksi.",
    "Saya juga pernah mengerjakan platform pendidikan dan pengadaan. Di aplikasi saya, DartClip, LLM membaca transkrip video dan mengembalikan penanda waktu. DartClip lalu menyarankan potongan video agar editor bisa langsung melihat bagian yang menarik. Saya juga membuat WFC Spot untuk membantu pekerja jarak jauh mencari kafe dengan Wi-Fi dan stopkontak di peta Bali."
  ]
};

const periodWords = new Map([["present", "Sekarang"], ["to", "sampai"]]);
for (const month of ["long", "short"] as const) {
  for (let i = 0; i < 12; i++) {
    const date = new Date(2020, i, 1);
    periodWords.set(date.toLocaleString("en", { month }).toLowerCase(), date.toLocaleString("id", { month }));
  }
}

export function indonesianPeriod(period: string) {
  return period.replace(/\b[a-z]+\b/gi, word => periodWords.get(word.toLowerCase()) ?? word);
}
