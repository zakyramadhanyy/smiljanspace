// Semua teks, menu, dan lokasi ada di file ini.

export const site = {
  name: "Smiljan Space",
  tagline: "Multipurpose Space for Multisensory Experience",
  instagram: "https://www.instagram.com/smiljan.space/",
  whatsapp: "https://wa.me/6288809746306",
  whatsappLabel: "+62 888-0974-6306",
};

// DRAF: perlu persetujuan klien.
export const story = [
  "Biasanya dimulai dari secangkir kopi.",
  "Lalu mata berhenti di sebuah rak.",
  "Ada judul yang sudah lama ingin dibaca.",
  "Satu halaman.",
  "Lalu satu bab.",
  "Kopinya mendingin.",
  "Tidak ada yang keberatan.",
  "Di meja panjang, seseorang membuka laptop.",
  "Di sebelahnya, seseorang mulai menggambar.",
  "Kursi bergeser.",
  "Percakapan dimulai.",
  "Sore datang tanpa terasa.",
  "Satu ruang untuk membaca, bekerja, dan bertemu.",
  "Selamat datang di Smiljan.",
];

export type MenuItem = { name: string; price?: string; description: string };

// Harga muncul otomatis setelah `price` diisi, contoh: price: "35".
export const menu: { category: string; items: MenuItem[] }[] = [
  {
    category: "Kopi",
    items: [
      { name: "Smiljan Magic", description: "Double ristretto, racikan biji Kintamani dan Datar Kondang" },
      { name: "Palm Sugar Milk Coffee", description: "Kopi susu dengan gula aren" },
    ],
  },
  {
    category: "Non-Kopi",
    items: [
      { name: "Flavoured Tea", description: "Teh dengan pilihan rasa" },
      { name: "Mocktail", description: "Racikan segar tanpa alkohol" },
      { name: "Endemic Horizon", description: "Pala Banda, Java Cabya, Toba Andaliman. Khusus di Pelopor, Menteng" },
    ],
  },
  {
    category: "Makanan",
    items: [
      { name: "Quiche", description: "Buatan sendiri" },
      { name: "Brownies & Soft Cookies", description: "Teman membaca dan bekerja" },
      { name: "Sate Lidah Sapi", description: "Gaya Padang. Khusus di Pelopor, Menteng" },
    ],
  },
  {
    category: "Ruang Baca",
    items: [
      { name: "Space, Bintaro", description: "Koleksi buku desain dan seni, ditambah buku sumbangan kerabat" },
      { name: "Pelopor, Menteng", description: "Toko buku dan perpustakaan di rumah kolonial yang dipugar" },
    ],
  },
];

export type Place = { name: string; address: string; hours?: string };

// Sumber: linktr.ee/smiljan.space
export const locations: { city: string; places: Place[] }[] = [
  {
    city: "Bintaro",
    places: [
      { name: "Space", address: "Jl. Merpati II, Sawah Baru, Tangerang Selatan", hours: "08.00 – 22.00" },
      { name: "Maleo", address: "JC4 No. 8, Jl. Maleo XII, Pd. Pucung, Tangerang Selatan", hours: "07.00 – 22.00" },
    ],
  },
  {
    city: "Jakarta",
    places: [
      { name: "Pelopor", address: "Jl. Prof. Moh. Yamin No. 11, Menteng, Jakarta Pusat", hours: "07.00 – 22.00" },
      { name: "Makarya", address: "Jl. Matraman Raya No. 50, Kb. Manggis, Jakarta Timur", hours: "08.00 – 22.00" },
      { name: "Emhallway", address: "Jl. Sultan Hasanuddin Dalam, Blok M, Jakarta Selatan", hours: "08.00 – 22.00" },
      { name: "Antropolis", address: "Jl. Balai Bend. No. 12, Pd. Pinang, Jakarta Selatan", hours: "08.00 – 22.00" },
      { name: "Southspare", address: "Jl. BDN 1, Cilandak Barat, Jakarta Selatan", hours: "08.00 – 22.00" },
    ],
  },
  {
    city: "Bandung",
    places: [
      { name: "Progo", address: "Jl. Progo No. 2, Citarum, Bandung" },
      { name: "Residencestair", address: "Summarecon Mall, Jl. Bulevar Teknopolis G-7, Cisaranten Kidul, Bandung", hours: "07.00 – 22.00" },
    ],
  },
  {
    city: "Cirebon",
    places: [{ name: "Dutchbook", address: "Jl. Ciremai, Kejaksan, Cirebon", hours: "08.00 – 22.00" }],
  },
  {
    city: "Semarang",
    places: [{ name: "Rejalma", address: "Jl. Pandanaran, Semarang", hours: "09.00 – 21.00" }],
  },
];

export const mapsUrl = (p: Place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Smiljan ${p.name}, ${p.address}`)}`;
