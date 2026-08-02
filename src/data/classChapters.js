/**
 * classChapters.js
 * Data bab (chapter) per kelas — tiap bab dipetakan ke worldId yang sudah ada.
 * Fokus awal: Kelas 4 — Bilangan 10.000, Pecahan, Bangun Datar
 */

export const CLASS_CHAPTERS = {
  4: {
    subject: 'Matematika Kelas IV',
    subjectIcon: '📐',
    subjectColor: '#FF9800',
    description: 'Pelajari Bilangan s.d. 10.000, Pecahan Senilai & Campuran, serta Segi Banyak & Bangun Datar!',
    chapters: [
      {
        id: 'c4-1',
        worldId: 1,         // memetakan ke World 1
        order: 1,
        title: 'Bilangan s.d. 10.000',
        subtitle: 'Nilai tempat, membandingkan, & operasi bilangan!',
        icon: '🪙',
        color: '#4CAF50',
        bgColor: 'rgba(16, 185, 129, 0.12)',
        borderColor: 'rgba(16, 185, 129, 0.35)',
        description: 'Pelajari nilai tempat ribuan, membandingkan & mengurutkan bilangan, penjumlahan & pengurangan s.d. 10.000, perkalian & pembagian s.d. 100, operasi campuran, serta nilai uang.',
        keyPoints: [
          'Nilai tempat (satuan, puluhan, ratusan, ribuan) & membandingkan bilangan',
          'Penjumlahan & pengurangan s.d. 10.000, serta perkalian & pembagian s.d. 100',
          'Operasi hitung campuran & memecahkan masalah penggunaan uang',
        ],
        example: 'Raka membawa uang Rp10.000. Dia membeli 2 pensil seharga Rp3.000 per pensil. Berapa uang kembalian Raka? → Rp10.000 - (2 × Rp3.000) = Rp10.000 - Rp6.000 = Rp4.000.',
        location: 'TKP 1: Desa Padi, Jawa Tengah',
        locationIcon: '🌾',
      },
      {
        id: 'c4-2',
        worldId: 2,         // memetakan ke World 2
        order: 2,
        title: 'Pecahan Senilai & Campuran',
        subtitle: 'Pecahan senilai, membandingkan, & penjumlahan pecahan!',
        icon: '🍰',
        color: '#FF9800',
        bgColor: 'rgba(245, 158, 11, 0.12)',
        borderColor: 'rgba(245, 158, 11, 0.35)',
        description: 'Pahami pecahan senilai, cara menyederhanakan pecahan, membandingkan & mengurutkan pecahan, pecahan campuran, serta penjumlahan & pengurangan pecahan penyebut sama.',
        keyPoints: [
          'Menentukan pecahan senilai & menyederhanakan pecahan',
          'Membandingkan pecahan & memahami konsep pecahan campuran',
          'Penjumlahan & pengurangan pecahan dengan penyebut yang sama',
        ],
        example: 'Apakah 2/4 senilai dengan 1/2? Sederhanakan 4/8! → Ya, senilai. 4/8 disederhanakan menjadi 1/2 dengan membagi pembilang dan penyebut dengan 4.',
        location: 'TKP 2: Pasar Terapung, Kalimantan',
        locationIcon: '🛶',
      },
      {
        id: 'c4-3',
        worldId: 3,         // memetakan ke World 3
        order: 3,
        title: 'Segi Banyak & Bangun Datar',
        subtitle: 'Segi banyak, luas & keliling persegi/segitiga!',
        icon: '📐',
        color: '#9C27B0',
        bgColor: 'rgba(156, 39, 176, 0.12)',
        borderColor: 'rgba(156, 39, 176, 0.35)',
        description: 'Mengenal segi banyak beraturan & tidak beraturan, serta menghitung luas & keliling persegi, persegi panjang, dan segitiga.',
        keyPoints: [
          'Mengenal segi banyak beraturan (sama sisi/sudut) & tidak beraturan',
          'Menghitung luas bangun datar (persegi, persegi panjang, segitiga)',
          'Menghitung keliling bangun datar (persegi, persegi panjang, segitiga)',
        ],
        example: 'Sebuah lapangan berbentuk persegi panjang memiliki panjang 10 m dan lebar 5 m. Berapa luas dan kelilingnya? → Luas = 10 × 5 = 50 m². Keliling = 2 × (10 + 5) = 30 m.',
        location: 'TKP 3: Jayawijaya & Raja Ampat',
        locationIcon: '🏔️',
      },
    ],
  },
};
