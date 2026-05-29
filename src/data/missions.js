export const MISSIONS_BY_WORLD = {
  // ==================== DUNIA 1: JELAJAH JAWA (FASE A - KELAS 1-2 SD) ====================
  1: [
    {
      id: "1-0",
      worldId: 1,
      title: "Lumbung Desa Padi",
      locationName: "Desa Padi di Jawa Tengah",
      storyIntro: "Selamat datang di Desa Padi, Jawa Tengah! Sena & Rara membantu Pak Tani mengumpulkan hasil panen padi, menata ikat jerami kering, dan menyusun karung beras cadangan di lumbung desa. Ayo bantu mereka agar persediaan makanan warga tersusun rapi!",
      material: {
        concept: "Penjumlahan Angka 1-20",
        explanation: "Penjumlahan artinya menyatukan kelompok benda agar jumlahnya menjadi lebih banyak. Kita melambangkan penjumlahan dengan tanda tambah (+).",
        example: "Misalnya, kamu punya 8 jeruk, lalu ayah memberimu 5 jeruk lagi. Total jerukmu menjadi 8 + 5 = 13 jeruk.",
        visualHint: "Sena sedang membawa sekeranjang padi kuning, didampingi ilustrasi ikat padi yang melompat bertambah banyak."
      },
      nodes: [
        {
          id: "w1-m1-n1",
          storyContext: "Sena membantu Pak Tani mengumpulkan ikat padi yang baru dipotong dari sawah sebelah utara dan selatan untuk dinaikkan ke atas gerobak kayu lumbung.",
          question: "Ada 8 ikat padi di gerobak utara. Ada 7 ikat padi di gerobak selatan. Berapa total ikat padi Pak Tani?",
          answer: 15,
          answerType: "number",
          hint: "Coba tambahkan angka 8 dengan 7. Kamu bisa menghitung maju dari 8 sebanyak 7 langkah.",
          fragment: "9",
          questionPhaseA: "Ada 8 ikat padi di gerobak utara. Ada 7 ikat padi di gerobak selatan. Berapa total ikat padi Pak Tani?",
          answerPhaseA: 15,
          questionPhaseB: "Ada 35 ikat padi di gerobak utara. Ada 27 ikat padi di gerobak selatan. Berapa total ikat padi Pak Tani?",
          answerPhaseB: 62,
          questionPhaseC: "Ada 245 ikat padi di gerobak utara. Ada 378 ikat padi di gerobak selatan. Berapa total ikat padi Pak Tani?",
          answerPhaseC: 623
        },
        {
          id: "w1-m1-n2",
          storyContext: "Rara membantu menumpuk karung beras cadangan pangan desa di rak lumbung agar aman dari gigitan hama tikus tanah.",
          question: "Ada 9 karung beras di lumbung. Pak Tani membawa masuk 6 karung beras lagi. Berapa total karung beras sekarang?",
          answer: 15,
          answerType: "number",
          hint: "Hitung total karung dengan menjumlahkan angka 9 dengan angka 6.",
          fragment: "A",
          questionPhaseA: "Ada 9 karung beras di lumbung. Pak Tani membawa masuk 6 karung beras lagi. Berapa total karung beras sekarang?",
          answerPhaseA: 15,
          questionPhaseB: "Ada 48 karung beras di lumbung. Pak Tani membawa masuk 25 karung beras lagi. Berapa total karung beras sekarang?",
          answerPhaseB: 73,
          questionPhaseC: "Ada 560 karung beras di lumbung. Pak Tani membawa masuk 295 karung beras lagi. Berapa total karung beras sekarang?",
          answerPhaseC: 855
        },
        {
          id: "w1-m1-n3",
          storyContext: "Sena membantu menata ikat jerami kering yang akan digunakan sebagai alas agar karung gabah padi tidak lembap terkena lantai.",
          question: "Ada 11 ikat jerami kering di rak. Pak Tani menambah 5 ikat jerami lagi. Berapa total ikat jerami sekarang?",
          answer: 16,
          answerType: "number",
          hint: "Jumlahkan 11 ikat jerami dengan 5 ikat jerami untuk menemukan hasilnya.",
          fragment: "5",
          questionPhaseA: "Ada 11 ikat jerami kering di rak. Pak Tani menambah 5 ikat jerami lagi. Berapa total ikat jerami sekarang?",
          answerPhaseA: 16,
          questionPhaseB: "Ada 56 ikat jerami kering di rak. Pak Tani menambah 19 ikat jerami lagi. Berapa total ikat jerami sekarang?",
          answerPhaseB: 75,
          questionPhaseC: "Ada 640 ikat jerami kering di rak. Pak Tani menambah 185 ikat jerami lagi. Berapa total ikat jerami sekarang?",
          answerPhaseC: 825
        }
      ],
      timeLimit: 240,
      rewardXP: 100,
      extractionCode: "9A5",
      successStory: "Pak Tani sangat gembira! Seluruh hasil panen dan lumbung desa tersusun rapi. Beliau memberikan kita Lencana Desa Padi dan membukakan pintu keluar rahasia!",
      badge: { name: "Ranger Sawah", icon: "🌾" }
    },
    {
      id: "1-1",
      worldId: 1,
      title: "Oleh-Oleh Beringharjo",
      locationName: "Pasar Tradisional Yogyakarta",
      storyIntro: "Wah, ramai sekali Pasar Beringharjo di Yogyakarta! Sena & Rara membantu Bu Tedjo berbelanja oleh-oleh makanan khas Bakpia Pathok, menghitung sisa buah jeruk dagangan pedagang, dan menghitung lembar kain lurik tradisional Jawa.",
      material: {
        concept: "Pengurangan Angka 1-20",
        explanation: "Pengurangan artinya mengambil beberapa benda dari kelompoknya sehingga jumlahnya berkurang menjadi lebih sedikit. Kita melambangkan pengurangan dengan tanda kurang (-).",
        example: "Misalnya, kamu membawa 10 roti manis, lalu dimakan adik sebanyak 4 roti. Sisa rotimu sekarang tinggal 10 - 4 = 6 roti.",
        visualHint: "Rara memegang selendang kain tenun lurik indah di depan toko pasar, dengan ikon kain yang berkurang dari gantungan."
      },
      nodes: [
        {
          id: "w1-m2-n1",
          storyContext: "Bu Tedjo memborong kotak makanan manis khas Bakpia Pathok untuk dibagikan kepada anak-anak panti asuhan di dekat pasar.",
          question: "Bu Tedjo membeli 14 kotak bakpia. Ibu memberikan 5 kotak bakpia kepada anak-anak. Berapa sisa kotak bakpia sekarang?",
          answer: 9,
          answerType: "number",
          hint: "Coba kurangkan 14 dengan 5. Hitung mundur 5 langkah dari angka 14.",
          fragment: "8",
          questionPhaseA: "Bu Tedjo membeli 14 kotak bakpia. Ibu memberikan 5 kotak bakpia kepada anak-anak. Berapa sisa kotak bakpia sekarang?",
          answerPhaseA: 9,
          questionPhaseB: "Bu Tedjo membeli 75 kotak bakpia. Ibu memberikan 28 kotak bakpia kepada anak-anak. Berapa sisa kotak bakpia sekarang?",
          answerPhaseB: 47,
          questionPhaseC: "Bu Tedjo membeli 650 kotak bakpia. Ibu memberikan 275 kotak bakpia kepada anak-anak. Berapa sisa kotak bakpia sekarang?",
          answerPhaseC: 375
        },
        {
          id: "w1-m2-n2",
          storyContext: "Sena membantu pedagang buah jeruk lokal menghitung sisa dagangannya setelah dibeli oleh pengunjung pasar pagi ini.",
          question: "Ada 18 buah jeruk di keranjang. Pengunjung membeli 9 buah jeruk tersebut. Sisa berapa buah jeruk di keranjang?",
          answer: 9,
          answerType: "number",
          hint: "Kurangkan angka 18 dengan angka 9 untuk mencari sisa jeruk di keranjang pedagang.",
          fragment: "Y",
          questionPhaseA: "Ada 18 buah jeruk di keranjang. Pengunjung membeli 9 buah jeruk tersebut. Sisa berapa buah jeruk di keranjang?",
          answerPhaseA: 9,
          questionPhaseB: "Ada 82 buah jeruk di keranjang. Pengunjung membeli 36 buah jeruk tersebut. Sisa berapa buah jeruk di keranjang?",
          answerPhaseB: 46,
          questionPhaseC: "Ada 820 buah jeruk di keranjang. Pengunjung membeli 365 buah jeruk tersebut. Sisa berapa buah jeruk di keranjang?",
          answerPhaseC: 455
        },
        {
          id: "w1-m2-n3",
          storyContext: "Rara menghitung sisa gulungan kain lurik garis-garis tradisional yang dipajang di etalase depan Toko Beringharjo.",
          question: "Toko mempunyai 20 lembar kain lurik. Sebanyak 12 lembar kain lurik sudah terjual. Berapa sisa lembar kain lurik?",
          answer: 8,
          answerType: "number",
          hint: "Lakukan pengurangan 20 dikurangi 12 untuk menemukan sisa kain lurik.",
          fragment: "2",
          questionPhaseA: "Toko mempunyai 20 lembar kain lurik. Sebanyak 12 lembar kain lurik sudah terjual. Berapa sisa lembar kain lurik?",
          answerPhaseA: 8,
          questionPhaseB: "Toko mempunyai 90 lembar kain lurik. Sebanyak 47 lembar kain lurik sudah terjual. Berapa sisa lembar kain lurik?",
          answerPhaseB: 43,
          questionPhaseC: "Toko mempunyai 900 lembar kain lurik. Sebanyak 475 lembar kain lurik sudah terjual. Berapa sisa lembar kain lurik?",
          answerPhaseC: 425
        }
      ],
      timeLimit: 240,
      rewardXP: 120,
      extractionCode: "8Y2",
      successStory: "Hebat! Bu Tedjo dan para pedagang pasar Beringharjo sangat terbantu dengan keahlian berhitungmu yang cepat. Kita dihadiahi Lencana Lurik Tradisional!",
      badge: { name: "Batik Master", icon: "🧣" }
    },
    {
      id: "1-2",
      worldId: 1,
      title: "Pantai Parangtritis",
      locationName: "Pantai Parangtritis",
      storyIntro: "Angin laut berembus hangat di Pantai Parangtritis, Yogyakarta! Sena & Rara membantu penjaga pantai menghitung jumlah kepiting pasir kecil, merapikan nomor urut pelampung penyelamat, dan mengurutkan kapal nelayan dari yang terdekat.",
      material: {
        concept: "Mengenal Angka & Urutan",
        explanation: "Belajar membandingkan mana angka yang nilainya lebih besar atau lebih kecil, serta menyusun deretan angka secara teratur dari yang terkecil ke terbesar.",
        example: "Misalnya, membandingkan angka 12, 18, dan 15. Angka paling kecil adalah 12, dan jika diurutkan menjadi: 12, 15, 18.",
        visualHint: "Sena memegang kompas penunjuk arah di pantai pasir hitam, dengan angka-angka nomor pelampung berbaris rapi."
      },
      nodes: [
        {
          id: "w1-m3-n1",
          storyContext: "Sena berjalan di pesisir pantai berpasir hitam dan menolong nelayan menghitung tangkapan kepiting pasir kecil.",
          question: "Sena menemukan kepiting pasir kecil. Ada 13 kepiting jantan dan 6 kepiting betina. Berapa total kepiting pasir?",
          answer: 19,
          answerType: "number",
          hint: "Hitung total kepiting dengan menambahkan jumlah kepiting jantan (13) dan betina (6).",
          fragment: "6",
          questionPhaseA: "Sena menemukan kepiting pasir kecil. Ada 13 kepiting jantan dan 6 kepiting betina. Berapa total kepiting pasir?",
          answerPhaseA: 19,
          questionPhaseB: "Sena menemukan kepiting pasir kecil. Ada 58 kepiting jantan dan 37 kepiting betina. Berapa total kepiting pasir?",
          answerPhaseB: 95,
          questionPhaseC: "Sena menemukan kepiting pasir kecil. Ada 485 kepiting jantan dan 378 kepiting betina. Berapa total kepiting pasir?",
          answerPhaseC: 863
        },
        {
          id: "w1-m3-n2",
          storyContext: "Rara merapikan gantungan ban pelampung keselamatan pos penjaga pantai yang urutan nomornya teracak berantakan.",
          question: "Lengkapi urutan nomor pelampung berikut: 14, 15, ..., 17, 18. Angka berapakah yang hilang?",
          answer: 16,
          answerType: "number",
          hint: "Cari angka yang berada persis di antara angka 15 dan angka 17 dalam urutan bilangan asli.",
          fragment: "P",
          questionPhaseA: "Lengkapi urutan nomor pelampung berikut: 14, 15, ..., 17, 18. Angka berapakah yang hilang?",
          answerPhaseA: 16,
          questionPhaseB: "Lengkapi urutan nomor pelampung berikut: 54, 57, ..., 63, 66. Angka berapakah yang hilang?",
          answerPhaseB: 60,
          questionPhaseC: "Lengkapi urutan nomor pelampung berikut: 125, 250, ..., 500, 625. Angka berapakah yang hilang?",
          answerPhaseC: 375
        },
        {
          id: "w1-m3-n3",
          storyContext: "Penjaga pantai sedang mengamati radar keselamatan untuk memandu berlabuh 3 kapal nelayan tradisional dari laut.",
          question: "Jarak Kapal A = 18 meter. Kapal B = 12 meter. Kapal C = 15 meter. Kapal mana yang paling dekat?",
          answer: "B",
          answerType: "number",
          hint: "Bandingkan jarak kapal 18m, 12m, dan 15m. Jarak paling dekat adalah jarak dengan nilai angka terkecil.",
          fragment: "1",
          questionPhaseA: "Jarak Kapal A = 18 meter. Kapal B = 12 meter. Kapal C = 15 meter. Kapal mana yang paling dekat? (Jawab dengan huruf A, B, atau C)",
          answerPhaseA: "B",
          questionPhaseB: "Jarak Kapal A = 85 meter. Kapal B = 72 meter. Kapal C = 93 meter. Kapal mana yang paling dekat? (Jawab dengan huruf A, B, atau C)",
          answerPhaseB: "B",
          questionPhaseC: "Jarak Kapal A = 650 meter. Kapal B = 480 meter. Kapal C = 520 meter. Kapal mana yang paling dekat? (Jawab dengan huruf A, B, atau C)",
          answerPhaseC: "B"
        }
      ],
      timeLimit: 240,
      rewardXP: 150,
      extractionCode: "6P1",
      successStory: "Penjaga pantai sangat bangga! Keadaan pantai aman terkendali dan seluruh pelampung keselamatan teratur rapi. Kita dianugerahi Lencana Jagawana Pantai!",
      badge: { name: "Penjaga Pantai", icon: "⚓" }
    }
  ],

  // ==================== DUNIA 2: PETUALANGAN KALIMANTAN (FASE B - KELAS 3-4 SD) ====================
  2: [
    {
      id: "2-0",
      worldId: 2,
      title: "Pasar Terapung Lok Baintan",
      locationName: "Pasar Terapung Banjarmasin",
      storyIntro: "Selamat datang di Pasar Terapung Lok Baintan, Kalimantan Selatan! Sena & Rara naik perahu motor klotok kayu menyusuri sungai untuk membantu acil-acil (ibu-ibu pedagang) menghitung buah rambutan, keranjang pisang, dan pesanan soto Banjar.",
      material: {
        concept: "Perkalian Dasar",
        explanation: "Perkalian adalah penjumlahan angka yang sama secara berulang-ulang. Kita melambangkan perkalian dengan tanda silang (x).",
        example: "Misalnya, 4 x 3 artinya ada 4 keranjang, dan setiap keranjang berisi 3 apel. Totalnya: 3 + 3 + 3 + 3 = 12 apel.",
        visualHint: "Sena menaiki klotok kayu terapung di sungai lebar Banjarmasin, dikelilingi perahu acil berisi tumpukan kelapa dan pisang."
      },
      nodes: [
        {
          id: "w2-m1-n1",
          storyContext: "Acil Aminah di perahu kayu sebelah kita sedang mengikat buah rambutan manis untuk segera dijual ke para pembeli.",
          question: "Acil membuat 6 ikat rambutan. Setiap ikat berisi 9 buah rambutan. Berapa total buah rambutan?",
          answer: 54,
          answerType: "number",
          hint: "Hitung perkalian 6 dikali 9 (6 x 9), yang sama dengan menjumlahkan angka 9 sebanyak 6 kali.",
          fragment: "3",
          questionPhaseA: "Acil membuat 3 ikat rambutan. Setiap ikat berisi 4 buah rambutan. Berapa total buah rambutan?",
          answerPhaseA: 12,
          questionPhaseB: "Acil membuat 6 ikat rambutan. Setiap ikat berisi 9 buah rambutan. Berapa total buah rambutan?",
          answerPhaseB: 54,
          questionPhaseC: "Acil membuat 15 ikat rambutan. Setiap ikat berisi 12 buah rambutan. Berapa total buah rambutan?",
          answerPhaseC: 180
        },
        {
          id: "w2-m1-n2",
          storyContext: "Sena membantu memindahkan keranjang anyaman bambu berisi pisang ambon tebal dari perahu ke dermaga penimbunan.",
          question: "Ada 4 keranjang di perahu klotok. Setiap keranjang berisi 12 buah pisang. Berapa total buah pisang?",
          answer: 48,
          answerType: "number",
          hint: "Lakukan perkalian 4 dikali 12 (4 x 12) untuk mencari total buah pisang.",
          fragment: "5",
          questionPhaseA: "Ada 3 keranjang di perahu klotok. Setiap keranjang berisi 5 buah pisang. Berapa total buah pisang?",
          answerPhaseA: 15,
          questionPhaseB: "Ada 4 keranjang di perahu klotok. Setiap keranjang berisi 12 buah pisang. Berapa total buah pisang?",
          answerPhaseB: 48,
          questionPhaseC: "Ada 12 keranjang di perahu klotok. Setiap keranjang berisi 15 buah pisang. Berapa total buah pisang?",
          answerPhaseC: 180
        },
        {
          id: "w2-m1-n3",
          storyContext: "Rara mendata jumlah pesanan mangkuk makanan hangat soto Banjar yang dipesan rombongan turis di perahu warung terapung.",
          question: "Ada 7 meja memesan soto Banjar. Setiap meja memesan 5 mangkuk soto. Berapa total mangkuk soto?",
          answer: 35,
          answerType: "number",
          hint: "Hitung perkalian 7 dikali 5 (7 x 5) untuk mendapatkan total mangkuk soto.",
          fragment: "K",
          questionPhaseA: "Ada 5 meja memesan soto Banjar. Setiap meja memesan 2 mangkuk soto. Berapa total mangkuk soto?",
          answerPhaseA: 10,
          questionPhaseB: "Ada 7 meja memesan soto Banjar. Setiap meja memesan 5 mangkuk soto. Berapa total mangkuk soto?",
          answerPhaseB: 35,
          questionPhaseC: "Ada 14 meja memesan soto Banjar. Setiap meja memesan 8 mangkuk soto. Berapa total mangkuk soto?",
          answerPhaseC: 112
        }
      ],
      timeLimit: 300,
      rewardXP: 200,
      extractionCode: "35K",
      successStory: "Luar biasa! Acil-acil pedagang sungai sangat senang karena dagangan mereka terjual rapi tanpa salah hitung. Kita dianugerahi Lencana Petualang Sungai Banjar!",
      badge: { name: "Nahkoda Klotok", icon: "🛶" }
    },
    {
      id: "2-1",
      worldId: 2,
      title: "Rehabilitasi Tanjung Puting",
      locationName: "Hutan Hujan Kalimantan",
      storyIntro: "Sena & Rara berada di tengah rimbanya Hutan Hujan Kalimantan! Di pusat rehabilitasi Tanjung Puting ini, kita akan membantu tim peneliti membagi adil makanan pisang anak Orangutan, bibit kantong semar, dan pot bunga anggrek hitam.",
      material: {
        concept: "Pembagian Dasar",
        explanation: "Pembagian artinya memecah atau membagikan sekelompok benda menjadi beberapa bagian yang sama rata/adil. Kita melambangkan pembagian dengan tanda titik dua (:).",
        example: "Misalnya, kamu punya 12 kue kering untuk dibagikan rata kepada 3 teman. Setiap teman akan menerima 12 : 3 = 4 kue.",
        visualHint: "Rara mencatat di papan klip kertas kayu, di depannya ada seekor Orangutan ceria yang memegang buah pisang."
      },
      nodes: [
        {
          id: "w2-m2-n1",
          storyContext: "Rara membuat janji temu dengan dokter hewan untuk membantu membagi adil buah pisang emas camilan sore untuk anak-anak orangutan.",
          question: "Dokter membawa 48 buah pisang emas. Pisang dibagikan rata kepada 6 anak orangutan. Berapa buah pisang per anak?",
          answer: 8,
          answerType: "number",
          hint: "Hitung pembagian 48 dibagi 6 (48 : 6), yang berarti mencari angka yang jika dikalikan 6 menghasilkan 48.",
          fragment: "8",
          questionPhaseA: "Dokter membawa 12 buah pisang emas. Pisang dibagikan rata kepada 3 anak orangutan. Berapa buah pisang per anak?",
          answerPhaseA: 4,
          questionPhaseB: "Dokter membawa 48 buah pisang emas. Pisang dibagikan rata kepada 6 anak orangutan. Berapa buah pisang per anak?",
          answerPhaseB: 8,
          questionPhaseC: "Dokter membawa 150 buah pisang emas. Pisang dibagikan rata kepada 15 anak orangutan. Berapa buah pisang per anak?",
          answerPhaseC: 10
        },
        {
          id: "w2-m2-n2",
          storyContext: "Sena membantu merapikan bibit tanaman hias kantong semar liar pelindung serangga ke dalam kotak kayu pembibitan baru.",
          question: "Ada 35 bibit kantong semar. Bibit diletakkan merata ke dalam 5 kotak. Berapa bibit di setiap kotak?",
          answer: 7,
          answerType: "number",
          hint: "Lakukan pembagian 35 dibagi 5 (35 : 5) untuk mendapatkan jumlah tanaman per kotak kayu.",
          fragment: "H",
          questionPhaseA: "Ada 15 bibit kantong semar. Bibit diletakkan merata ke dalam 3 kotak. Berapa bibit di setiap kotak?",
          answerPhaseA: 5,
          questionPhaseB: "Ada 35 bibit kantong semar. Bibit diletakkan merata ke dalam 5 kotak. Berapa bibit di setiap kotak?",
          answerPhaseB: 7,
          questionPhaseC: "Ada 120 bibit kantong semar. Bibit diletakkan merata ke dalam 8 kotak. Berapa bibit di setiap kotak?",
          answerPhaseC: 15
        },
        {
          id: "w2-m2-n3",
          storyContext: "Rara menghitung pot bunga Anggrek Hitam khas Kalimantan Timur yang langka untuk dipajang di rak kaca pameran botani.",
          question: "Ada 72 pot anggrek hitam. Pot disusun merata di 8 rak kaca. Berapa pot anggrek di setiap rak?",
          answer: 9,
          answerType: "number",
          hint: "Bagikan angka 72 dengan angka 8 (72 : 8) untuk menemukan jumlah pot anggrek per rak kaca.",
          fragment: "4",
          questionPhaseA: "Ada 16 pot anggrek hitam. Pot disusun merata di 4 rak kaca. Berapa pot anggrek di setiap rak?",
          answerPhaseA: 4,
          questionPhaseB: "Ada 72 pot anggrek hitam. Pot disusun merata di 8 rak kaca. Berapa pot anggrek di setiap rak?",
          answerPhaseB: 9,
          questionPhaseC: "Ada 144 pot anggrek hitam. Pot disusun merata di 12 rak kaca. Berapa pot anggrek di setiap rak?",
          answerPhaseC: 12
        }
      ],
      timeLimit: 300,
      rewardXP: 220,
      extractionCode: "8H4",
      successStory: "Dokter hewan dan tim peneliti hutan hujan memberikan apresiasi tinggi! Hewan terlindungi dengan baik dan inventaris tanaman tertata rapi. Lencana Orangutan Protector kini milikmu!",
      badge: { name: "Penjaga Rimba", icon: "🦧" }
    },
    {
      id: "2-2",
      worldId: 2,
      title: "Misteri Sungai Mahakam",
      locationName: "Sungai Mahakam",
      storyIntro: "Sena & Rara sedang mengarungi Sungai Mahakam menggunakan perahu kayu panjang. Kita bertugas membantu tim navigasi mengukur batas wilayah air aman pesut mahakam menggunakan pecahan dan membagi kayu bakar kayu.",
      material: {
        concept: "Pecahan Sederhana (1/2, 1/4, 3/4)",
        explanation: "Pecahan menunjukkan seberapa banyak bagian benda yang kita ambil dibandingkan dengan jumlah keseluruhan potongan benda yang utuh.",
        example: "Misalnya, sebuah semangka dipotong sama besar menjadi 4 bagian. Jika kamu memakan 3 potongan, maka bagian yang dimakan bernilai 3/4.",
        visualHint: "Sena sedang bersandar di lambung perahu memegang teropong laut, di dekatnya lumba-lumba air tawar melompat."
      },
      nodes: [
        {
          id: "w2-m3-n1",
          storyContext: "Rara memetakan daerah perlindungan lumba-lumba air tawar pesut mahakam agar terlindung dari baling-baling perahu cepat.",
          question: "Wilayah air dibagi menjadi 4 zona. Sebanyak 3 zona adalah area aman pesut. Berapa pecahan area aman?",
          answer: "3/4",
          answerType: "fraction",
          hint: "Nilainya adalah 3 dari total 4 bagian lingkaran daerah zona aman, ditulis dengan pembatas garis miring.",
          fragment: "3",
          questionPhaseA: "Wilayah air dibagi menjadi 2 zona. 1 zona adalah area aman pesut. Berapa pecahan area aman? (Contoh tulis: 1/2)",
          answerPhaseA: "1/2",
          questionPhaseB: "Wilayah air dibagi menjadi 4 zona. Sebanyak 3 zona adalah area aman pesut. Berapa pecahan area aman? (Contoh tulis: 3/4)",
          answerPhaseB: "3/4",
          questionPhaseC: "Wilayah air dibagi menjadi 8 zona. Sebanyak 6 zona adalah area aman pesut. Berapa bentuk pecahan paling sederhana area aman? (Contoh tulis: 3/4)",
          answerPhaseC: "3/4"
        },
        {
          id: "w2-m3-n2",
          storyContext: "Sena menyiapkan bahan bakar kayu bakar tebal kering untuk digunakan memasak di tungku perapian kayu dapur perahu.",
          question: "Kayu bakar dipotong menjadi 4 bagian. Rara memakai 1 bagian untuk memasak. Berapa pecahan kayu yang dipakai?",
          answer: "1/4",
          answerType: "fraction",
          hint: "Bagian yang digunakan adalah 1 bagian dari keseluruhan 4 bagian kayu bakar utuh yang dipotong.",
          fragment: "P",
          questionPhaseA: "Kayu bakar dipotong menjadi 2 bagian. Rara memakai 1 bagian untuk memasak. Berapa pecahan kayu yang dipakai? (Contoh tulis: 1/2)",
          answerPhaseA: "1/2",
          questionPhaseB: "Kayu bakar dipotong menjadi 4 bagian. Rara memakai 1 bagian untuk memasak. Berapa pecahan kayu yang dipakai? (Contoh tulis: 1/4)",
          answerPhaseB: "1/4",
          questionPhaseC: "Kayu bakar dipotong menjadi 8 bagian. Rara memakai 2 bagian untuk memasak. Berapa bentuk pecahan paling sederhana kayu yang dipakai? (Contoh tulis: 1/4)",
          answerPhaseC: "1/4"
        },
        {
          id: "w2-m3-n3",
          storyContext: "Sena membantu nelayan merentangkan jala apung di sungai untuk mendata jumlah ikan air tawar endemik Mahakam.",
          question: "Jaring nelayan sepanjang 12 meter. Setengah (1/2) bagian jaring terendam air. Berapa meter jaring yang basah?",
          answer: 6,
          answerType: "number",
          hint: "Hitung setengah dari panjang jaring 12 meter, yaitu sama nilainya dengan membagi 12 dengan 2.",
          fragment: "4",
          questionPhaseA: "Jaring nelayan sepanjang 8 meter. Setengah (1/2) bagian jaring terendam air. Berapa meter jaring yang basah?",
          answerPhaseA: 4,
          questionPhaseB: "Jaring nelayan sepanjang 12 meter. Setengah (1/2) bagian jaring terendam air. Berapa meter jaring yang basah?",
          answerPhaseB: 6,
          questionPhaseC: "Jaring nelayan sepanjang 48 meter. Setengah (1/2) bagian jaring terendam air. Berapa meter jaring yang basah?",
          answerPhaseC: 24
        }
      ],
      timeLimit: 300,
      rewardXP: 250,
      extractionCode: "3P4",
      successStory: "Selamat! Peta konservasi pesut terpasang sempurna dan perahu kita melaju aman tanpa kendala. Kapten perahu menganugerahimu Lencana Sahabat Pesut Mahakam!",
      badge: { name: "Sahabat Pesut", icon: "🐬" }
    }
  ],

  // ==================== DUNIA 3: EKSPEDISI TIMUR INDONESIA (FASE C - KELAS 5-6 SD) ====================
  3: [
    {
      id: "3-0",
      worldId: 3,
      title: "Pelestarian Danau Toba",
      locationName: "Danau Toba",
      storyIntro: "Selamat datang di Kepulauan Eksotik Timur Nusantara! Sena & Rara memulai rute pertamanya dengan mengamati tingkat kebersihan air di Danau Toba, mengkalkulasi panen keramba ikan mas, dan mengukur persentase tenunan selendang kain Ulos Batak.",
      material: {
        concept: "Persen & Desimal Dasar",
        explanation: "Persen (%) adalah pecahan khusus per seratus. Desimal adalah bentuk pecahan persepuluh, perseratus dst. yang ditulis menggunakan koma (,).",
        example: "Misalnya, 25% artinya 25/100 (atau seperempat). Desimal 0,75 setara nilainya dengan pecahan 3/4.",
        visualHint: "Rara berdiri di tebing tinggi memandang hamparan biru danau Toba, memegang komputer tablet pelacak pencemaran air."
      },
      nodes: [
        {
          id: "w3-m1-n1",
          storyContext: "Rara mencatat persentase kebersihan danau dari stasiun sensor pantau otomatis kelestarian ekosistem air Danau Toba.",
          question: "Ada 200 sampel air danau yang diuji. Sebanyak 15% sampel tercemar ringan. Berapa banyak lokasi yang tercemar?",
          answer: 30,
          answerType: "number",
          hint: "Hitung 15% dikali 200, yaitu sama dengan mengalikan pecahan (15 / 100) dikalikan dengan 200.",
          fragment: "7",
          questionPhaseA: "Ada 20 lokasi sampel air. Sebanyak 5 lokasi tercemar ringan. Berapa banyak lokasi air yang bersih?",
          answerPhaseA: 15,
          questionPhaseB: "Ada 100 sampel air danau yang diuji. Sebanyak 25 sampel tercemar ringan. Berapa banyak lokasi yang tercemar?",
          answerPhaseB: 25,
          questionPhaseC: "Ada 200 sampel air danau yang diuji. Sebanyak 15% sampel tercemar ringan. Berapa banyak lokasi yang tercemar?",
          answerPhaseC: 30
        },
        {
          id: "w3-m1-n2",
          storyContext: "Sena menimbang berat ikan mas hasil panen nelayan Toba menggunakan timbangan desimal digital di dermaga keramba apung.",
          question: "Timbangan A = 0,45 kg ikan mas. Timbangan B = 0,3 kg ikan mas. Berapa kg total berat gabungan ikan?",
          answer: 0.75,
          answerType: "number",
          hint: "Jumlahkan bilangan desimal 0,45 dengan 0,3. Pastikan menjajajarkan posisi tanda koma secara lurus (0,45 + 0,30).",
          fragment: "5",
          questionPhaseA: "Timbangan A = 4 kg ikan mas. Timbangan B = 3 kg ikan mas. Berapa kg total berat gabungan ikan?",
          answerPhaseA: 7,
          questionPhaseB: "Timbangan A = 4.5 kg ikan mas. Timbangan B = 3.5 kg ikan mas. Berapa kg total berat gabungan ikan?",
          answerPhaseB: 8,
          questionPhaseC: "Timbangan A = 0,45 kg ikan mas. Timbangan B = 0,3 kg ikan mas. Berapa kg total berat gabungan ikan? (Tulis menggunakan koma, misal: 0,75)",
          answerPhaseC: 0.75
        },
        {
          id: "w3-m1-n3",
          storyContext: "Rara menghitung kemajuan pembuatan selembar selendang kain tenun Ulos tradisional Batak bercorak indah milik pengrajin lokal.",
          question: "Target panjang kain Ulos adalah 5 meter. Baru ditenun sepanjang 4 meter. Berapa persen kain yang selesai?",
          answer: 80,
          answerType: "number",
          hint: "Bentuk pecahannya adalah 4 meter dari 5 meter (4/5). Ubahlah ke bentuk persen dengan mengalikan pecahan (4 / 5) x 100%.",
          fragment: "T",
          questionPhaseA: "Target panjang kain Ulos adalah 5 meter. Baru ditenun sepanjang 3 meter. Berapa meter lagi yang belum ditenun?",
          answerPhaseA: 2,
          questionPhaseB: "Target panjang kain Ulos adalah 10 meter. Baru ditenun sepanjang 5 meter. Berapa pecahan kain yang selesai? (Tulis pecahan, misal: 1/2)",
          answerPhaseB: "1/2",
          questionPhaseC: "Target panjang kain Ulos adalah 5 meter. Baru ditenun sepanjang 4 meter. Berapa persen kain yang selesai? (Ketik angkanya saja, misal: 80)",
          answerPhaseC: 80
        }
      ],
      timeLimit: 360,
      rewardXP: 300,
      extractionCode: "75T",
      successStory: "Luar biasa! Seluruh data sensor danau tervalidasi dengan sempurna dan pengrajin kain tenun Ulos sangat bangga. Lencana Tenun Ulos Emas kini milikmu!",
      badge: { name: "Penjaga Danau", icon: "🏔️" }
    },
    {
      id: "3-1",
      worldId: 3,
      title: "Konservasi Bahari Wayag",
      locationName: "Raja Ampat",
      storyIntro: "Yuk menyelam di kepulauan terumbu karang Raja Ampat, Papua Barat! Sena & Rara ditugaskan mengukur rasio kelestarian spesies penyu sisik, menghitung perbandingan ikan badut di anemon, dan mendata panen mutiara super.",
      material: {
        concept: "Rasio & Perbandingan",
        explanation: "Perbandingan atau rasio membandingkan ukuran dua kelompok benda yang berbeda dengan cara pembagian sederhana.",
        example: "Misalnya, rasio kelereng Andi dan Budi adalah 3 : 2. Jika total kelereng ada 10 butir, kelereng Andi adalah (3 / 5) x 10 = 6 butir.",
        visualHint: "Sena menyelam di bawah laut jernih dikelilingi karang kipas merah marun, di depannya ada penyu laut hijau besar berenang."
      },
      nodes: [
        {
          id: "w3-m2-n1",
          storyContext: "Rara mencatat perbandingan penyu hijau dan penyu sisik yang dirawat di area karantina stasiun perlindungan penyu laut.",
          question: "Rasio penyu hijau dan penyu sisik adalah 4 : 3. Total seluruh penyu adalah 28 ekor. Berapa jumlah penyu hijau?",
          answer: 16,
          answerType: "number",
          hint: "Total bagian perbandingan adalah 4 + 3 = 7 bagian. Jumlah penyu hijau dihitung dengan rumus (4 / 7) dikalikan dengan 28.",
          fragment: "3",
          questionPhaseA: "Ada 12 penyu hijau dan 8 penyu sisik. Berapa total seluruh penyu di penangkaran?",
          answerPhaseA: 20,
          questionPhaseB: "Ada 24 penyu hijau. Setengah (1/2) dari penyu hijau adalah penyu sisik. Berapa banyak penyu sisik?",
          answerPhaseB: 12,
          questionPhaseC: "Rasio penyu hijau dan penyu sisik adalah 4 : 3. Total seluruh penyu adalah 28 ekor. Berapa jumlah penyu hijau?",
          answerPhaseC: 16
        },
        {
          id: "w3-m2-n2",
          storyContext: "Sena menghitung perbandingan populasi ikan badut oranye (clownfish) dan ikan badut hitam yang berenang di satu kelompok anemon karang.",
          question: "Rasio ikan badut oranye dan hitam adalah 3 : 2. Ada 15 ikan badut oranye. Berapa total seluruh ikan badut?",
          answer: 25,
          answerType: "number",
          hint: "3 bagian setara dengan 15 ekor (1 bagian = 5 ekor). Total seluruh ikan badut adalah penjumlahan perbandingan (3 + 2 = 5 bagian) dikali 5.",
          fragment: "R",
          questionPhaseA: "Ada 10 ikan badut oranye dan 5 ikan badut hitam. Berapa selisih jumlah ikan badut oranye dan hitam?",
          answerPhaseA: 5,
          questionPhaseB: "Rasio ikan badut oranye dan hitam adalah 1 : 2. Ada 10 ikan badut oranye. Berapa banyak ikan badut hitam?",
          answerPhaseB: 20,
          questionPhaseC: "Rasio ikan badut oranye dan hitam adalah 3 : 2. Ada 15 ikan badut oranye. Berapa total seluruh ikan badut?",
          answerPhaseC: 25
        },
        {
          id: "w3-m2-n3",
          storyContext: "Rara membantu menyeleksi butir mutiara budidaya tiram air laut Raja Ampat untuk diekspor ke pelabuhan mancanegara.",
          question: "Ada 40 butir mutiara laut dipanen. Rasio mutiara super dan biasa adalah 5 : 3. Berapa selisih jumlah butir mutiara?",
          answer: 10,
          answerType: "number",
          hint: "Total bagian adalah 5 + 3 = 8 bagian. Cari jumlah mutiara super (5/8 x 40) and mutiara biasa (3/8 x 40), lalu cari selisih selisihnya dengan dikurangi.",
          fragment: "5",
          questionPhaseA: "Ada 15 butir mutiara super dan 10 butir mutiara biasa. Berapa total mutiara dipanen?",
          answerPhaseA: 25,
          questionPhaseB: "Ada 40 butir mutiara. Sebanyak seperempat (1/4) bagian adalah mutiara super. Berapa butir mutiara super?",
          answerPhaseB: 10,
          questionPhaseC: "Ada 40 butir mutiara laut dipanen. Rasio mutiara super dan biasa adalah 5 : 3. Berapa selisih jumlah butir mutiara?",
          answerPhaseC: 10
        }
      ],
      timeLimit: 360,
      rewardXP: 350,
      extractionCode: "3R5",
      successStory: "Fantastis! Ekosistem bahari Raja Ampat tercatat sehat dan penyeleksian mutiara selesai tanpa ada kesalahan rasio. Lencana Penyelamat Karang Papua berhasil kamu dapatkan!",
      badge: { name: "Pelindung Karang", icon: "🦪" }
    },
    {
      id: "3-2",
      worldId: 3,
      title: "Salju Puncak Jayawijaya",
      locationName: "Puncak Jayawijaya",
      storyIntro: "Dingin sekali! Sena & Rara menjejakkan kaki di lautan salju abadi Puncak Jayawijaya, Papua! Kita harus mendaki tebing es curam dan memecahkan persamaan aljabar sederhana untuk menyetel sensor cuaca dan berat ransel logistik.",
      material: {
        concept: "Aljabar Sederhana (x + 3 = 10)",
        explanation: "Aljabar sederhana melatih kita mencari sebuah angka misterius yang dilambangkan dengan huruf (seperti x) agar persamaan matematika bernilai seimbang.",
        example: "Misalnya, x + 5 = 12. Untuk mencari x, kurangkan angka 12 dengan 5 di sisi sebelah kanan, sehingga didapatkan nilai x = 12 - 5 = 7.",
        visualHint: "Sena memegang tongkat pendakian gunung es, mengenakan jaket bulu tebal di dekat tenda pos bersalju Jayawijaya."
      },
      nodes: [
        {
          id: "w3-m3-n1",
          storyContext: "Sena mengkalibrasi temperatur udara termometer digital pos pemantau suhu abadi es agar stasiun dapat memancarkan data cuaca stabil.",
          question: "Bantu kalibrasi sensor termometer dengan persamaan aljabar: x + 3 = 10. Berapakah nilai x?",
          answer: 7,
          answerType: "number",
          hint: "Cari angka jika ditambah 3 menghasilkan 10. Caranya kurangi angka 10 dengan 3 di sisi sebelah kanan.",
          fragment: "7",
          questionPhaseA: "Sensor termometer menunjukkan angka 7. Jika suhu naik 3 derajat, berapa derajat suhunya sekarang?",
          answerPhaseA: 10,
          questionPhaseB: "Jika suhu udara x ditambah 10 menghasilkan 25 derajat (x + 10 = 25). Berapakah nilai x?",
          answerPhaseB: 15,
          questionPhaseC: "Bantu kalibrasi sensor termometer dengan persamaan aljabar: x + 3 = 10. Berapakah nilai x?",
          answerPhaseC: 7
        },
        {
          id: "w3-m3-n2",
          storyContext: "Rara membantu merapikan pembagian beban berat ransel logistik makanan bekal cadangan darurat agar seimbang kanan dan kiri saat mendaki.",
          question: "Dua kantong logistik (2x) ditambah tali 4 kg totalnya 20 kg (2x + 4 = 20). Berapa kg berat satu kantong (x)?",
          answer: 8,
          answerType: "number",
          hint: "Kurangi angka 20 dengan 4 sehingga didapatkan 2x = 16. Langkah berikutnya bagilah angka 16 dengan 2 untuk menemukan nilai x.",
          fragment: "J",
          questionPhaseA: "Ada dua kantong logistik yang beratnya sama. Jika total beratnya adalah 16 kg, berapa kg berat satu kantong?",
          answerPhaseA: 8,
          questionPhaseB: "Dua kantong logistik (2x) beratnya sama. Jika ditambah tali 4 kg beratnya 14 kg (2x + 4 = 14). Berapa berat satu kantong (x)?",
          answerPhaseB: 5,
          questionPhaseC: "Dua kantong logistik (2x) ditambah tali 4 kg totalnya 20 kg (2x + 4 = 20). Berapa kg berat satu kantong (x)?",
          answerPhaseC: 8
        },
        {
          id: "w3-m3-n3",
          storyContext: "Sena mengukur panjang sisa tali pengaman panjat tebing es yang terpasang kokoh di lintasan curam jalur pendakian menuju puncak.",
          question: "Tali dipotong 5 meter. Sisa panjang tali sekarang adalah 15 meter (x - 5 = 15). Berapakah panjang tali awal (x)?",
          answer: 20,
          answerType: "number",
          hint: "Tambahkan panjang sisa tali pengaman (15 meter) dengan potongan tali yang diambil Sena (5 meter).",
          fragment: "8",
          questionPhaseA: "Tali pengaman sepanjang 15 meter dipotong 5 meter. Berapa meter sisa panjang tali sekarang?",
          answerPhaseA: 10,
          questionPhaseB: "Sebuah tali jika dibagi dua sama panjang menghasilkan potongan sepanjang 12 meter. Berapa panjang tali awal?",
          answerPhaseB: 24,
          questionPhaseC: "Tali dipotong 5 meter. Sisa panjang tali sekarang adalah 15 meter (x - 5 = 15). Berapakah panjang tali awal (x)?",
          answerPhaseC: 20
        }
      ],
      timeLimit: 360,
      rewardXP: 400,
      extractionCode: "7J8",
      successStory: "Selamat! Puncak bersalju Jayawijaya berhasil ditaklukkan, stasiun cuaca aktif mengirimkan data suhu stabil, dan tim mendaki dengan aman. Kamu dianugerahi Lencana Tertinggi Jayawijaya!",
      badge: { name: "Penakluk Puncak", icon: "🏔️" }
    }
  ]
};
