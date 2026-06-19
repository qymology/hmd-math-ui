// Struktur organisasi HMDM FMIPA UI 2026 (dari publikasi "Introducing Pendobrak Limitasi").
// Nama fungsionaris sengaja dikosongkan — silakan lengkapi (jangan diisi karangan).

export type Peran = { posisi: string; periode: string };
export type Pengalaman = { organisasi: string; peran: Peran[] };
export type Pendidikan = {
  institusi: string;
  jurusan?: string;
  periode: string;
  catatan?: string[];
};
export type Profil = {
  headline?: string;
  foto?: string; // taruh file di /public/pengurus/<file>, lalu isi path-nya di sini
  linkedin?: string;
  pengalaman?: Pengalaman[];
  pendidikan?: Pendidikan[];
};

export type Jabatan = {
  slug: string;
  posisi: string;
  nama?: string; // isi nama fungsionaris di sini
  prodi?: string;
  angkatan?: string;
  profil?: Profil; // isi untuk mengaktifkan halaman detail /pengurus/<slug>
};

export const pengurusInti: Jabatan[] = [
  {
    slug: "ketua-himpunan",
    posisi: "Ketua Himpunan",
    nama: "Muhammad Yusuf Syaifuddin",
    prodi: "Ilmu Aktuaria",
    angkatan: "2024",
    profil: {
      headline:
        "President of HMD Matematika FMIPA UI · Former Head of Actuarial Case Competition (ACC) LOGIKA UI 2025 · Mahasiswa Ilmu Aktuaria, Universitas Indonesia",
      foto: "/pengurus/muhammad-yusuf-syaifuddin.jpeg",
      linkedin: "https://www.linkedin.com/in/muhammad-yusuf-syaifuddin-8b74342a9/",
      pengalaman: [
        {
          organisasi: "Himpunan Mahasiswa Departemen Matematika FMIPA UI",
          peran: [
            { posisi: "President", periode: "Mar 2026 – Sekarang" },
            { posisi: "Deputy II of Financial Bureau", periode: "Mar 2025 – Apr 2026" },
            { posisi: "Intern Staff of Financial Bureau", periode: "Nov 2024 – Feb 2025" },
          ],
        },
        {
          organisasi: "Universitas Indonesia",
          peran: [
            { posisi: "Teaching Assistant — Elementary Linear Algebra", periode: "Agu 2025 – Sekarang" },
            { posisi: "Teaching Assistant — Introduction to Data Science", periode: "Agu 2025 – Sekarang" },
          ],
        },
        {
          organisasi: "LOGIKA UI",
          peran: [
            { posisi: "Head of Actuarial Case Competition Division", periode: "Jul 2025 – Sekarang" },
          ],
        },
        {
          organisasi: "Math League 2026",
          peran: [{ posisi: "Technical Coordinator", periode: "Jul 2025 – Sekarang" }],
        },
      ],
      pendidikan: [
        {
          institusi: "Universitas Indonesia",
          jurusan: "Ilmu Aktuaria (S1)",
          periode: "Jul 2024 – Sekarang",
        },
        {
          institusi: "SMAN 29 Jakarta",
          jurusan: "IPA",
          periode: "Jul 2021 – Jun 2024",
          catatan: [
            "Nilai: 92.15",
            "Aktivitas: PMR 29, Basket",
            "Lulus dengan IPK tertinggi ke-2 angkatan 2024",
          ],
        },
      ],
    },
  },
  {
    slug: "sekretaris-umum",
    posisi: "Sekretaris Umum",
    nama: "Lydia",
    prodi: "Ilmu Aktuaria",
    angkatan: "2024",
  },
  {
    slug: "bendahara-treasurer",
    posisi: "Bendahara (Treasurer)",
    nama: "Naura",
    prodi: "Ilmu Aktuaria",
    angkatan: "2024",
  },
  {
    slug: "bendahara-controller",
    posisi: "Bendahara (Controller)",
    nama: "Nazwa",
    prodi: "Ilmu Aktuaria",
    angkatan: "2024",
  },
  {
    slug: "koordinator-minat-bakat",
    posisi: "Koordinator Minat & Bakat",
    nama: "Pasha",
    prodi: "Ilmu Aktuaria",
    angkatan: "2024",
  },
  {
    slug: "koordinator-komunikasi-informasi",
    posisi: "Koordinator Komunikasi & Informasi",
    nama: "Vesia",
    prodi: "Statistika",
    angkatan: "2024",
  },
];

// Program studi yang dinaungi Departemen Matematika FMIPA UI.
export const programStudi = [
  { nama: "Matematika", jenjang: "Sarjana (S1)" },
  { nama: "Statistika", jenjang: "Sarjana (S1)" },
  { nama: "Ilmu Aktuaria", jenjang: "Sarjana (S1)" },
  { nama: "Matematika", jenjang: "Magister (S2)" },
];

// Kontak HMDM. Isi email resmi bila ada (mengaktifkan form kirim pesan via email);
// Instagram sudah terisi. Biarkan kosong jika belum ada (jangan dikarang).
export const kontak = {
  instagram: "https://www.instagram.com/hmdmathui/",
  instagramHandle: "@hmdmathui",
  email: "",
  lokasi: "Departemen Matematika, FMIPA Universitas Indonesia, Kampus UI Depok",
};

// Konten halaman Tentang — teks resmi Grand Design HMDM FMIPA UI 2026 (verbatim).
export const tentang = {
  tagline: "Bersatu Dobrak Limitasi",
  visi: "Mewujudkan HMD Matematika FMIPA UI 2026 sebagai ruang kolektif yang fungsional serta berperan sebagai katalis dalam pengembangan potensi mahasiswa untuk menciptakan individu yang kompeten dan berdaya saing.",
  misi: [
    "Membangun internal HMD Matematika FMIPA UI 2026 sebagai ruang kolektif yang merangkul berbagai perspektif guna membentuk fungsionaris yang kompeten dan berdaya.",
    "Memastikan sistem advokasi yang responsif dan berkelanjutan sebagai perwujudan semangat kolektif dalam mendukung kesejahteraan mahasiswa Departemen Matematika.",
    "Menyediakan wadah aktualisasi diri yang fungsional guna mengatalisasi pengembangan minat, bakat, serta potensi mahasiswa Departemen Matematika dalam menciptakan sumber daya yang kompeten.",
    "Menjadi katalis dalam membangun hubungan yang sinergis dan komunikatif dengan seluruh elemen pendukung guna memperluas ruang kolaborasi serta memberikan manfaat bagi mahasiswa Departemen Matematika.",
  ] as string[],
};

// Tiga nilai HMDM 2026 (Kolektif | Katalis | Kompeten) — definisi verbatim Grand Design.
export type Nilai = { nama: string; deskripsi: string };
export const nilai: Nilai[] = [
  {
    nama: "Kolektif",
    deskripsi:
      "HMD Matematika FMIPA UI 2026 hadir sebagai wadah yang mengedepankan semangat kebersamaan dan kolaborasi inklusif bagi seluruh warga Departemen Matematika. Kami percaya bahwa setiap pencapaian besar berakar dari sinergi antar elemen, membangun kekuatan kolektif dari potensi yang beragam untuk bergerak maju bersama.",
  },
  {
    nama: "Katalis",
    deskripsi:
      "HMD Matematika FMIPA UI 2026 berperan sebagai penggerak aktif yang mempercepat transformasi potensi warga menjadi aksi nyata. Sebagai motor penggerak, kami hadir untuk mengakomodasi niat, ide, dan harapan agar tidak hanya berhenti sebagai rencana, melainkan terealisasi secara optimal melalui program-program yang solutif dan responsif.",
  },
  {
    nama: "Kompeten",
    deskripsi:
      "HMD Matematika FMIPA UI 2026 berfokus mencetak fungsionaris dan warga yang memiliki keunggulan kualitas serta daya saing tinggi. Dengan menghadirkan ruang bertumbuh dan eksplorasi potensi yang relevan, kami menyiapkan warga untuk menjadi pribadi yang kompeten di bidangnya dan mampu memberikan kontribusi yang nyata.",
  },
];

// Filosofi logo HMDM 2026 — tiap elemen & maknanya (verbatim Grand Design).
export type ElemenLogo = { elemen: string; makna: string };
export const filosofiLogo: ElemenLogo[] = [
  {
    elemen: "Warna Merah",
    makna:
      "Melambangkan keberanian bertransformasi dan semangat pantang menyerah. Merepresentasikan peran Katalis dalam menggerakkan perubahan.",
  },
  {
    elemen: "3 Aliran Nadi",
    makna:
      "Melambangkan sinergi tiga fokusan ilmu (Matematika, Statistika, dan Ilmu Aktuaria) yang berbeda karakteristik, namun mengalir menuju satu jantung perjuangan yang sama. Hal ini mencerminkan nilai Kolektif dalam membangun kolaborasi tanpa batas.",
  },
  {
    elemen: "Warna Kuning",
    makna:
      "Melambangkan kehangatan dan inklusivitas. Mencerminkan nilai Kolektif untuk memastikan seluruh warga bertumbuh bersama.",
  },
  {
    elemen: "13 Sinar Pancaran",
    makna:
      "Melambangkan tiga belas biro dan departemen yang bergerak serentak menyebarkan kebermanfaatan. Setiap pancaran sinar berperan sebagai Katalis dalam mengonversi aspirasi warga menjadi aksi nyata yang berdaya guna.",
  },
  {
    elemen: "Simbol Genggaman",
    makna:
      "Melambangkan komitmen dalam menjaga standar kualitas organisasi. Genggaman ini mencerminkan nilai Kompeten melalui kesiapan untuk memberikan kontribusi nyata yang terbaik bagi seluruh warga Departemen Matematika.",
  },
];

export type UnitTipe = "Departemen" | "Biro";

export type Deputi = { nama: string; peran: string };
export type Anggota = { nama: string; prodi: string; angkatan: string };

// Kontak/profil tiap orang (kepala, deputi, staf) — diisi lewat /admin.
export type KontakPerson = {
  linkedin?: string;
  whatsapp?: string; // nomor (mis. 6281234…) atau URL wa.me
  email?: string;
  pengalaman?: string[]; // riwayat pengalaman/jabatan
};

// Program kerja milik tiap divisi (untuk halaman detail). Tiap proker punya foto sendiri.
export type DivisiProker = {
  judul: string;
  akronim?: string;
  ringkas: string;
  galeri?: string[]; // foto kegiatan khusus proker ini
};

export type Divisi = {
  slug: string;
  nama: string;
  tipe: UnitTipe;
  deskripsi: string;
  kepala?: string; // nama kepala departemen/biro — isi nanti (jangan dikarang)
  deputi?: Deputi[]; // wakil/deputi per fungsi
  staf?: Anggota[]; // anggota staf
  // --- Konten halaman detail (/struktur/<slug>) — diisi lewat /admin ---
  fotoBph?: string; // 1 foto bersama BPH + Deputi (tampil di kartu homepage)
  deskripsiPanjang?: string; // paragraf penjelasan peran/tujuan divisi
  tugas?: string[]; // tugas pokok / fungsi / job description
  proker?: DivisiProker[]; // program kerja divisi (+ foto per proker)
  galeri?: string[]; // galeri pemanis (foto umum di luar proker)
  kontak?: Record<string, KontakPerson>; // detail kontak per nama orang
};

export const divisi: Divisi[] = [
  {
    slug: "aksioma",
    nama: "Aksioma",
    tipe: "Departemen",
    deskripsi: "Advokasi dan Kesejahteraan Mahasiswa",
    kepala: "Bintang",
    deputi: [{ nama: "Tamimah", peran: "Deputi I" }],
    staf: [
      { nama: "Suci Hajra", prodi: "Statistika", angkatan: "2024" },
      { nama: "Hans Jarvis Tanadi", prodi: "Statistika", angkatan: "2025" },
      { nama: "Juliet Agustine Wijaya", prodi: "Statistika", angkatan: "2025" },
      { nama: "Meidiandra Kurfaith", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Meylisa Nuraulia Sopian", prodi: "Statistika", angkatan: "2025" },
      { nama: "Ni Putu Namerta Kirana", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Saburo Mehetabel Johan", prodi: "Statistika", angkatan: "2025" },
      { nama: "Syaqira Andika Kirana", prodi: "Statistika", angkatan: "2025" },
      { nama: "Zuwita Ramadhani", prodi: "Statistika", angkatan: "2025" },
    ],
  },
  {
    slug: "biner",
    nama: "Biner",
    tipe: "Departemen",
    deskripsi: "Bina Karier dan Entrepreneur",
    kepala: "Ivander",
    deputi: [{ nama: "Naubilla", peran: "Deputi I" }],
    staf: [
      { nama: "Farisan Hindami S.", prodi: "Ilmu Aktuaria", angkatan: "2024" },
      { nama: "Alyssa Kireira R.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Ashalina Shaista A.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Bulan Cecillia A.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Daniel Mulyanto G.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Fadsya Zahira F.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Jeff Reynard H.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Lofesradwa Entomi", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Moreno Putra T.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Muhammad Rizqy S.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Muhammad Taqi S.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Shabrina Andini W.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Shahira Nashwa A.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "chart",
    nama: "Chart",
    tipe: "Departemen",
    deskripsi: "Creativity in Harmony of Art",
    kepala: "Samantha",
    deputi: [{ nama: "Tangguh", peran: "Deputi I" }],
    staf: [
      { nama: "Hesekiel Rafael V. L. S.", prodi: "Statistika", angkatan: "2024" },
      { nama: "Alysia Kiraniputri W.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Andreas Dwiandra P. S.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Angelica Gabriela L.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Fathir Yudistira Aji S.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Hazimah Ufaira", prodi: "Matematika", angkatan: "2025" },
      { nama: "Indrawati Kusuma", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Joselynn Evangeline", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Muhammad Basheer M.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Naureen Putri R.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Rizqy Yusuf Adinegoro", prodi: "Matematika", angkatan: "2025" },
      { nama: "Sasi Nadya Shafwa S.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Yochanan Arya Pranadi C.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "radian",
    nama: "Radian",
    tipe: "Departemen",
    deskripsi: "Penalaran dan Keilmuan",
    kepala: "Adrian",
    deputi: [{ nama: "Firdha", peran: "Deputi I" }],
    staf: [
      { nama: "Inshovi Amiroh", prodi: "Statistika", angkatan: "2024" },
      { nama: "Syandana Rizky P.", prodi: "Ilmu Aktuaria", angkatan: "2024" },
      { nama: "Alvarado Jumadi P. P.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Chelsea Evengeline", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Chesta Adabi Martono", prodi: "Matematika", angkatan: "2025" },
      { nama: "Dimaz Satya Ardendi", prodi: "Matematika", angkatan: "2025" },
      { nama: "Keefa Ardaprathama P.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Khairin Nawal", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Manuel Jirre", prodi: "Matematika", angkatan: "2025" },
      { nama: "Nadiva Kayla N.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Nathanael Levi G.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Nelson Teja", prodi: "Statistika", angkatan: "2025" },
      { nama: "Theofil Yosafat P. N.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Vioreni Chafifah G.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "space",
    nama: "Space",
    tipe: "Departemen",
    deskripsi: "Sport Activities",
    kepala: "Satria",
    deputi: [{ nama: "Kenneth", peran: "Deputi I" }],
    staf: [
      { nama: "Darrel Christofer", prodi: "Statistika", angkatan: "2024" },
      { nama: "Eksha Zora Athallah", prodi: "Matematika", angkatan: "2024" },
      { nama: "Bagas Wibisono P. W.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Devi Gariani", prodi: "Statistika", angkatan: "2025" },
      { nama: "Dzaky Razzan Musyaffa", prodi: "Matematika", angkatan: "2025" },
      { nama: "Fahta Salsabilla", prodi: "Matematika", angkatan: "2025" },
      { nama: "Hana Kiara Ishii", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Jessica Kenisha", prodi: "Statistika", angkatan: "2025" },
      { nama: "Raka Abimanyu", prodi: "Matematika", angkatan: "2025" },
      { nama: "Muhammad Fazlul H.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Mohammad Abigail M. A.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Mohammed Aulia H. S.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Muhammad Ikhsan Zhahir", prodi: "Statistika", angkatan: "2025" },
      { nama: "Najmi Shafiyya Nafhanun", prodi: "Matematika", angkatan: "2025" },
      { nama: "Naura Mazaya Budianto", prodi: "Statistika", angkatan: "2025" },
      { nama: "Nazwa Aulia Basra", prodi: "Statistika", angkatan: "2025" },
      { nama: "Nidhan Putra Rama W.", prodi: "Matematika", angkatan: "2025" },
    ],
  },
  {
    slug: "sampling",
    nama: "Sampling",
    tipe: "Departemen",
    deskripsi: "Sosial Masyarakat Peduli Lingkungan",
    kepala: "Sarah",
    deputi: [{ nama: "Namira", peran: "Deputi I" }],
    staf: [
      { nama: "Nadia Fayyaza M.", prodi: "Matematika", angkatan: "2024" },
      { nama: "Anissa Rahmadhinta N.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Kayfa Avidati Mayla", prodi: "Matematika", angkatan: "2025" },
      { nama: "Nadintha Alya Kinanggi", prodi: "Statistika", angkatan: "2025" },
      { nama: "Nayla Azizah", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Qayshar Fawwaz An-Nafi", prodi: "Matematika", angkatan: "2025" },
      { nama: "Rafi Akram Fadhilah", prodi: "Statistika", angkatan: "2025" },
      { nama: "Rafifa Ramadhiani", prodi: "Matematika", angkatan: "2025" },
      { nama: "Theresia Avela Nayuki", prodi: "Matematika", angkatan: "2025" },
    ],
  },
  {
    slug: "simetri",
    nama: "Simetri",
    tipe: "Departemen",
    deskripsi: "Syiar Matematika Ar-Ruh Al-Islamiyah",
    kepala: "Naila",
    deputi: [{ nama: "Reshan", peran: "Deputi I" }],
    staf: [
      { nama: "Utsman Izzudien", prodi: "Matematika", angkatan: "2024" },
      { nama: "Fathi Abdulhaqqi", prodi: "Matematika", angkatan: "2025" },
      { nama: "Mazaya 'Atikah H.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Nabilla Melfisya", prodi: "Matematika", angkatan: "2025" },
      { nama: "Nur Afifah Tri Noviana", prodi: "Statistika", angkatan: "2025" },
      { nama: "Syafiq Maftuh", prodi: "Statistika", angkatan: "2025" },
    ],
  },
  {
    slug: "exponent",
    nama: "Exponent",
    tipe: "Biro",
    deskripsi: "Exploration, Regeneration, and Internal",
    kepala: "Dani",
    deputi: [{ nama: "Nazila", peran: "Deputi I" }],
    staf: [
      { nama: "Aisyah", prodi: "Matematika", angkatan: "2025" },
      { nama: "Arriza Hadiny", prodi: "Matematika", angkatan: "2025" },
      { nama: "Ezra Deziosa Santoso", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Gauvain Danishnara U.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Jocelyn Christina W.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Kayla Izzati", prodi: "Statistika", angkatan: "2025" },
      { nama: "Keisha Nurhanifah", prodi: "Matematika", angkatan: "2025" },
      { nama: "Khadijah Nur Wafirah", prodi: "Matematika", angkatan: "2025" },
      { nama: "Muhammad Arfa R. W.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Muhammad Nawaf A.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Nadira Kamila R.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Rakha Ezra Suprapto", prodi: "Matematika", angkatan: "2025" },
      { nama: "Syarifah Sheykha M.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "fungsi",
    nama: "Fungsi",
    tipe: "Biro",
    deskripsi: "Fundraising",
    kepala: "Rasikh",
    deputi: [{ nama: "Surya", peran: "Deputi I" }],
    staf: [
      { nama: "Ardhan Luthfi", prodi: "Matematika", angkatan: "2025" },
      { nama: "Krislyn Winny Riyadi", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Nayla Aura Malika", prodi: "Statistika", angkatan: "2025" },
      { nama: "Nazwa Syntiabela", prodi: "Statistika", angkatan: "2025" },
      { nama: "Noor Falikh Ahmada", prodi: "Matematika", angkatan: "2025" },
      { nama: "Rachel Anastasia S.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Siti Salna Rodiyanti", prodi: "Matematika", angkatan: "2025" },
      { nama: "Sulthan Nawfal Ghani", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "diskrit",
    nama: "Diskrit",
    tipe: "Biro",
    deskripsi: "Administrasi dan Kesekretariatan",
    kepala: "Callista",
    deputi: [{ nama: "Helen", peran: "Deputi I" }],
    staf: [
      { nama: "Faizah Nur Syifa", prodi: "Matematika", angkatan: "2024" },
      { nama: "Azra Syazwina S.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Fitri Amalia Siregar", prodi: "Matematika", angkatan: "2025" },
      { nama: "Keisha Adinda Aliffa", prodi: "Statistika", angkatan: "2025" },
      { nama: "Muhammad Fathan", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Najwa Laila Azzahra", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Shania Dewi Adelia", prodi: "Matematika", angkatan: "2025" },
    ],
  },
  {
    slug: "mean",
    nama: "Mean",
    tipe: "Biro",
    deskripsi: "Media, Entertainment, and Design",
    kepala: "Abid",
    deputi: [{ nama: "Hakika", peran: "Deputi I" }],
    staf: [
      { nama: "Deeba Zaina", prodi: "Statistika", angkatan: "2025" },
      { nama: "Hasan Rivai", prodi: "Matematika", angkatan: "2025" },
      { nama: "Putu Daiva A. D.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Tiara Putri Allisya", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Ufayra Sajida", prodi: "Ilmu Aktuaria", angkatan: "2025" },
    ],
  },
  {
    slug: "relasi",
    nama: "Relasi",
    tipe: "Biro",
    deskripsi: "Hubungan Masyarakat dan Publikasi",
    kepala: "Ratu",
    deputi: [{ nama: "Callysta", peran: "Deputi I" }],
    staf: [
      { nama: "Gloria Angelica Poesoko", prodi: "Matematika", angkatan: "2025" },
      { nama: "Jacqueline Aubrey H. A.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Jenny Mutiara Dwi S.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Kireina Azra Mukti", prodi: "Statistika", angkatan: "2025" },
      { nama: "Moreno Cedric W.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Nasywa Atiqah C.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Reynard Ivander", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Shasya Lily Pratiwi", prodi: "Statistika", angkatan: "2025" },
      { nama: "Theresia Callista G. S.", prodi: "Matematika", angkatan: "2025" },
    ],
  },
  {
    slug: "variansi",
    nama: "Variansi",
    tipe: "Biro",
    deskripsi: "Evaluasi Riset, Analisis, dan Manajemen",
    kepala: "Genisha",
    deputi: [
      { nama: "Rifki", peran: "Deputi Riset dan Analisis" },
      { nama: "Adrian", peran: "Deputi Evaluasi dan Manajemen" },
    ],
    staf: [
      { nama: "Alifia Febrina", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Anabella Nayla S.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Anisha Pramesthi B.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Beata Marvella W.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Gyta Enjelika P. G. S.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Izzati Rifqah", prodi: "Statistika", angkatan: "2025" },
      { nama: "Mitchel Aurelius S.", prodi: "Matematika", angkatan: "2025" },
      { nama: "Nikko Nabil V.", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Qyandra Azzahra D.", prodi: "Statistika", angkatan: "2025" },
      { nama: "Raise Kurniaty", prodi: "Ilmu Aktuaria", angkatan: "2025" },
      { nama: "Rina Nadia Salsabila", prodi: "Matematika", angkatan: "2025" },
      { nama: "Sultan Sahal Alrasit", prodi: "Matematika", angkatan: "2025" },
    ],
  },
];

// Program kerja unggulan HMDM FMIPA UI 2026 (Grand Design).
// Status pelaksanaan proker.
export type ProkerStatus = "Akan Datang" | "Pendaftaran Dibuka" | "Berjalan" | "Selesai";

// Tautan terkait proker (pendaftaran, info, dokumentasi, dll).
export type ProkerTautan = {
  label: string;
  url: string;
  utama?: boolean; // tandai tombol utama (mis. link pendaftaran)
};

export type Proker = {
  id: string;
  judul: string;
  akronim?: string; // kepanjangan / nama lengkap
  divisi: string; // koordinator penyelenggara
  periode: string;
  ringkas: string;
  inovasi?: boolean; // tandai proker inovasi
  // --- Konten halaman detail (/program-kerja/<id>) — isi saat tersedia, jangan dikarang ---
  status?: ProkerStatus;
  deskripsiLengkap?: string; // penjelasan panjang proker
  tujuan?: string[]; // tujuan / sasaran kegiatan
  galeri?: string[]; // foto dokumentasi di /public/proker/<id>/... (kosongkan bila belum ada)
  tautan?: ProkerTautan[]; // link pendaftaran / info / dokumentasi
};

export const prokerUnggulan: Proker[] = [
  {
    id: "pdm",
    judul: "PDM 2026",
    akronim: "Pengenalan Departemen Matematika 2026",
    divisi: "Biro Exponent",
    periode: "2026",
    ringkas:
      "Program pembinaan mahasiswa baru Departemen Matematika untuk mengenal lingkungan akademik dan sosial serta mempermudah adaptasi di dunia perkuliahan.",
  },
  {
    id: "forsil",
    judul: "FORSIL 2026",
    akronim: "Forum Silaturahmi 2026",
    divisi: "Departemen Sampling",
    periode: "2026",
    ringkas:
      "Mempererat hubungan antarmahasiswa Departemen Matematika sekaligus mengapresiasi dan merayakan kelulusan bagi yang telah menyelesaikan studinya.",
  },
  {
    id: "matrix",
    judul: "MATRIX XXI",
    akronim: "Mathematics Career Expo ke-21",
    divisi: "Departemen Biner",
    periode: "2026",
    ringkas:
      "Memperluas wawasan mahasiswa mengenai kehidupan pascakampus, meliputi aspek karier dan pengetahuan tentang dunia kerja.",
  },
  {
    id: "logika",
    judul: "LOGIKA 2026",
    akronim: "Lomba dan Kegiatan Matematika 2026",
    divisi: "Departemen Radian",
    periode: "2026",
    ringkas:
      "Rangkaian perlombaan matematika, statistika, dan ilmu aktuaria untuk siswa SMA sederajat dan mahasiswa se-Indonesia, sekaligus memperkenalkan Departemen Matematika FMIPA UI.",
  },
  {
    id: "math-league",
    judul: "Math League 2027",
    divisi: "Koordinator Minat & Bakat",
    periode: "2027",
    ringkas:
      "Kompetisi internal untuk mengembangkan minat, bakat, dan potensi di bidang kesenian, keilmuan, dan olahraga demi mendorong budaya prestatif.",
  },
  {
    id: "mail",
    judul: "MAIL",
    akronim: "Matematika Aktif Ikut Lomba",
    divisi: "Departemen Radian",
    periode: "2026",
    inovasi: true,
    ringkas:
      "Proker inovasi: ekosistem kompetisi yang terstruktur dan suportif lewat Sharing Session, Team Forming, dan Mentor Matching untuk mengubah niat berkompetisi menjadi prestasi nyata.",
  },
];

export type Jenis = "UTS" | "UAS" | "Kuis" | "Latihan";
export type Semester = "Ganjil" | "Genap";

export type Soal = {
  id: string;
  mataKuliah: string;
  kodeMK: string;
  tahun: number;
  semester: Semester;
  jenis: Jenis;
  dosen: string;
  adaKunci: boolean;
  topik: string[];
};

// Data dummy untuk demo UI bank soal (sebelum tersambung database).
export const soalDummy: Soal[] = [
  { id: "1", mataKuliah: "Kalkulus 1", kodeMK: "SCMA601101", tahun: 2024, semester: "Ganjil", jenis: "UTS", dosen: "Dr. Andi", adaKunci: true, topik: ["Limit", "Turunan"] },
  { id: "2", mataKuliah: "Kalkulus 1", kodeMK: "SCMA601101", tahun: 2024, semester: "Ganjil", jenis: "UAS", dosen: "Dr. Andi", adaKunci: false, topik: ["Integral"] },
  { id: "3", mataKuliah: "Aljabar Linear Elementer", kodeMK: "SCMA601102", tahun: 2023, semester: "Genap", jenis: "UTS", dosen: "Prof. Bima", adaKunci: true, topik: ["Matriks", "Determinan"] },
  { id: "4", mataKuliah: "Struktur Aljabar", kodeMK: "SCMA602301", tahun: 2024, semester: "Genap", jenis: "UAS", dosen: "Dr. Citra", adaKunci: true, topik: ["Grup", "Ring"] },
  { id: "5", mataKuliah: "Statistika Matematika", kodeMK: "SCMA602105", tahun: 2023, semester: "Ganjil", jenis: "Kuis", dosen: "Dr. Dewi", adaKunci: false, topik: ["Distribusi", "Estimasi"] },
  { id: "6", mataKuliah: "Analisis Real", kodeMK: "SCMA603201", tahun: 2024, semester: "Ganjil", jenis: "UTS", dosen: "Prof. Eka", adaKunci: true, topik: ["Barisan", "Kekontinuan"] },
  { id: "7", mataKuliah: "Kalkulus 2", kodeMK: "SCMA601201", tahun: 2024, semester: "Genap", jenis: "UAS", dosen: "Dr. Fajar", adaKunci: true, topik: ["Integral Lipat", "Deret"] },
  { id: "8", mataKuliah: "Persamaan Diferensial", kodeMK: "SCMA602203", tahun: 2022, semester: "Genap", jenis: "Latihan", dosen: "Dr. Gita", adaKunci: false, topik: ["PD Orde 1", "PD Orde 2"] },
  { id: "9", mataKuliah: "Aljabar Linear Elementer", kodeMK: "SCMA601102", tahun: 2024, semester: "Genap", jenis: "Kuis", dosen: "Prof. Bima", adaKunci: true, topik: ["Ruang Vektor"] },
  { id: "10", mataKuliah: "Statistika Matematika", kodeMK: "SCMA602105", tahun: 2024, semester: "Ganjil", jenis: "UTS", dosen: "Dr. Dewi", adaKunci: true, topik: ["Uji Hipotesis"] },
  { id: "11", mataKuliah: "Analisis Real", kodeMK: "SCMA603201", tahun: 2023, semester: "Ganjil", jenis: "UAS", dosen: "Prof. Eka", adaKunci: false, topik: ["Turunan", "Integral Riemann"] },
  { id: "12", mataKuliah: "Kalkulus 1", kodeMK: "SCMA601101", tahun: 2023, semester: "Ganjil", jenis: "Latihan", dosen: "Dr. Andi", adaKunci: true, topik: ["Limit"] },
];
