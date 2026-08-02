/**
 * classChapters.js
 * Data bab (chapter) per kelas — tiap bab dipetakan ke worldId yang sudah ada.
 * Fokus awal: Kelas 5 — Aljabar
 */

export const CLASS_CHAPTERS = {
  5: {
    subject: 'Matematika Kelas V',
    subjectIcon: '📐',
    subjectColor: '#2196F3',
    description: 'Pelajari Bilangan Cacah s.d. 100.000, Kelipatan & Faktor Persekutuan (KPK & FPB), serta Operasi Hitung Pecahan!',
    chapters: [
      {
        id: 'c5-1',
        worldId: 1,         // memetakan ke World 1 (misi & soal tetap sama, fase C)
        order: 1,
        title: 'Bilangan Cacah s.d. 100.000',
        subtitle: 'Membaca, menulis, & operasi bilangan cacah!',
        icon: '🪙',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        borderColor: '#4CAF50',
        description: 'Pelajari cara membaca, menulis, menentukan nilai tempat, membandingkan, serta melakukan operasi penjumlahan, pengurangan, perkalian, pembagian, dan masalah sehari-hari tentang uang sampai dengan 100.000.',
        keyPoints: [
          'Membaca dan menulis bilangan cacah besar sampai dengan 100.000',
          'Menentukan nilai tempat (satuan, puluhan, ratusan, ribuan, puluh ribuan)',
          'Membandingkan bilangan, penjumlahan, pengurangan, perkalian, pembagian, dan masalah uang',
        ],
        example: 'Harga tas sekolah Raka adalah Rp85.500 dan harga buku Rp12.000. Mana yang lebih mahal? Tuliskan nilai tempat dari Rp85.500! → Tas lebih mahal. Nilai tempat 8 adalah puluh ribuan, 5 adalah ribuan, 5 ratusan.',
        location: 'Desa Padi, Jawa Tengah',
        locationIcon: '🌾',
      },
      {
        id: 'c5-2',
        worldId: 2,         // memetakan ke World 2
        order: 2,
        title: 'KPK dan FPB',
        subtitle: 'Tentukan Kelipatan & Faktor Persekutuan!',
        icon: '⚖️',
        color: '#FF9800',
        bgColor: '#fff7ed',
        borderColor: '#FF9800',
        description: 'Belajar konsep kelipatan dan faktor persekutuan untuk mencari Kelipatan Persekutuan Terkecil (KPK) dan Faktor Persekutuan Terbesar (FPB) guna menyelesaikan masalah dalam kehidupan sehari-hari.',
        keyPoints: [
          'KPK: Kelipatan terkecil yang sama dari beberapa bilangan',
          'FPB: Faktor terbesar yang sama yang dapat membagi bilangan-bilangan tersebut',
          'Menyelesaikan masalah sehari-hari berkaitan dengan KPK dan FPB',
        ],
        example: 'Lampu A menyala setiap 4 detik, lampu B setiap 6 detik. Kapan menyala bersamaan? → KPK(4, 6) = 12 detik. Ibu punya 12 permen & 18 cokelat untuk dibagi rata. Berapa anak terbanyak yang menerima? → FPB(12, 18) = 6 anak.',
        location: 'Pasar Terapung, Kalimantan',
        locationIcon: '🛶',
      },
      {
        id: 'c5-3',
        worldId: 3,         // memetakan ke World 3
        order: 3,
        title: 'Operasi Hitung Pecahan',
        subtitle: 'Penjumlahan, pengurangan, kali, & bagi pecahan!',
        icon: '🍰',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        borderColor: '#9C27B0',
        description: 'Kuasai cara menjumlahkan dan mengurangkan pecahan dengan penyebut berbeda, operasi pecahan campuran, serta perkalian dan pembagian pecahan.',
        keyPoints: [
          'Menjumlahkan dan mengurangkan pecahan dengan menyamakan penyebutnya',
          'Melakukan perkalian pecahan (atas × atas, bawah × bawah) & pembagian pecahan (balik & kali)',
          'Menyelesaikan masalah sehari-hari berkaitan dengan operasi hitung pecahan',
        ],
        example: 'Sena memiliki 1/2 kg jeruk dan membeli lagi 1/3 kg. Berapa totalnya? → 1/2 + 1/3 = 3/6 + 2/6 = 5/6 kg. Jika 2/3 kue dibagi rata untuk 4 orang, berapa bagian tiap orang? → 2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = 1/6 bagian.',
        location: 'Puncak Jayawijaya, Papua',
        locationIcon: '🏔️',
      },
    ],
  },

  // Placeholder kelas lain bisa ditambah di sini nanti
  // 6: { ... }
};
