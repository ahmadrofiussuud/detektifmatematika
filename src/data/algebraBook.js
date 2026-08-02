/**
 * algebraBook.js
 * Buku Kurikulum Matematika Kelas V — 90 Halaman Materi Lengkap
 * Terbagi menjadi 3 Lingkup Materi (Bab), masing-masing terdiri dari 3 Pertemuan (per pertemuan 10 Halaman).
 */

export const MATHEMATICS_BOOKS = {
  // ==========================================
  // BAB 1: BILANGAN CACAH S.D. 100.000
  // ==========================================
  "c5-1": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '🪙',
        title: 'Selamat Datang!',
        subtitle: 'Pentingnya Bilangan Besar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Halo anak hebat! Hari ini kita akan masuk ke Dunia Bilangan Cacah. Mengapa kita perlu mempelajari bilangan besar hingga 100.000? Karena dalam kehidupan nyata, kita sering menggunakannya untuk menabung, bertransaksi belanja, dan mengukur luas sawah!',
        keyPoints: [
          'Bilangan cacah dimulai dari angka 0, 1, 2, 3, dan seterusnya.',
          'Di kelas 5, kita akan focus pada angka besar dari 10.000 sampai 100.000.',
          'Memahami angka besar membantu kita menjadi lebih cerdas mengelola uang.'
        ],
        example: {
          soal: 'Pak Tani memanen padi sebanyak 15.000 kg. Sebutkan contoh angka besar lain dalam kehidupan sehari-hari!',
          penyelesaian: 'Nominal harga tas sekolah Rp75.000, atau tabungan Sena di celengan Rp50.000 🌾'
        },
        rakaHint: 'Ayo mulai petualangan angka kita dengan ceria! Bersama Raka, matematika jadi seru! 🐥',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '📍',
        title: 'Pemisah Ribuan (Titik)',
        subtitle: 'Membaca angka tanpa pusing',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Membaca angka yang sangat panjang bisa membuat mata kita pusing. Untuk itu, matematika menggunakan tanda titik (.) sebagai pemisah ribuan. Tanda titik disisipkan setiap tiga digit, dihitung dari angka paling belakang.',
        keyPoints: [
          'Hitung 3 angka dari belakang, lalu sisipkan titik.',
          'Contoh: angka 25000 ditulis menjadi 25.000.',
          'Titik membantu kita mengenali satuan ribu, puluh ribu, dan ratus ribu.'
        ],
        example: {
          soal: 'Tuliskan angka 87500 dan 100000 menggunakan pemisah ribuan yang benar!',
          penyelesaian: '87500 ditulis menjadi 87.500, sedangkan 100000 ditulis menjadi 100.000 ✏️'
        },
        rakaHint: 'Ingat! Hitung dari kanan ke kiri sebanyak tiga angka sebelum meletakkan titik! 🕵️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🗣️',
        title: 'Membaca Puluh Ribuan',
        subtitle: 'Mengeja angka besar dengan lantang',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Setelah meletakkan titik pemisah ribuan, membaca angka besar menjadi sangat mudah. Bacalah bagian di depan titik terlebih dahulu sebagai "ribu", kemudian bacalah angka di belakang titik seperti biasa.',
        keyPoints: [
          'Angka 45.000 dibaca: empat puluh lima ribu.',
          'Angka 60.250 dibaca: enam puluh ribu dua ratus lima puluh.',
          'Jika ada angka 0 di depan, jangan dibaca sebagai nol ribu.'
        ],
        example: {
          soal: 'Bagaimana cara membaca nominal uang Rp85.500?',
          penyelesaian: 'Rp85.500 dibaca: Delapan puluh lima ribu lima ratus rupiah 🪙'
        },
        rakaHint: 'Jangan ragu mengeja dengan lantang! Latihan membaca membuatmu makin lancar! 🗣️',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '✏️',
        title: 'Menulis Bilangan besar',
        subtitle: 'Mengubah kata menjadi lambang angka',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Menuliskan angka besar dari kalimat kata-kata juga memerlukan ketelitian. Kita harus menulis digit angka sesuai dengan nilai tempatnya dan tidak boleh melewatkan angka nol penyangga.',
        keyPoints: [
          'Kata "puluh ribu" menandakan ada lima digit angka.',
          'Tuliskan bagian ribunya dahulu, beri titik, lalu tulis bagian ratusannya.',
          'Contoh: "tiga puluh ribu lima ratus" ditulis 30.500 (bukan 3.500).'
        ],
        example: {
          soal: 'Tuliskan lambang bilangan dari "sembilan puluh dua ribu empat puluh"!',
          penyelesaian: 'Ditulis menjadi: 92.040 (perhatikan angka 0 pada ratusan) ✍️'
        },
        rakaHint: 'Hati-hati dengan angka nol di tengah-tengah! Kehilangan satu angka nol bisa merubah nilai ribuan menjadi ratusan! 🧐',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📦',
        title: 'Konsep Nilai Tempat',
        subtitle: 'Rumah bagi setiap digit angka',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Bayangkan sebuah angka seperti apartemen bertingkat, di mana setiap digit menempati "kamar" atau posisinya sendiri. Posisi inilah yang disebut Nilai Tempat. Nilai tempat menentukan harga atau nilai dari digit tersebut.',
        keyPoints: [
          'Setiap digit dari kanan ke kiri memiliki kamar dengan nilai 10 kali lipat.',
          'Kamar terkecil di paling kanan adalah kamar Satuan.',
          'Kamar terbesar untuk angka puluh ribuan ada di posisi kelima.'
        ],
        example: {
          soal: 'Sebutkan nama-nama nilai tempat dari kanan ke kiri pada bilangan puluh ribuan!',
          penyelesaian: 'Satuan (posisi 1), Puluhan (posisi 2), Ratusan (posisi 3), Ribuan (posisi 4), Puluh Ribuan (posisi 5) 📦'
        },
        rakaHint: 'Semakin ke kiri posisinya, maka semakin besar pula nilai angkanya! 🚀',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '🔹',
        title: 'Satuan dan Puluhan',
        subtitle: 'Dua kamar pertama dari kanan',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Mari kita kenali lebih dekat kamar-kamar nilai tempat ini. Kamar pertama di paling kanan adalah Satuan, bernilai angka itu sendiri. Kamar kedua di kirinya adalah Puluhan, yang bernilai angka tersebut dikalikan sepuluh.',
        keyPoints: [
          'Digit satuan bernilai: angka × 1. Contoh: 5 pada 42.135 bernilai 5.',
          'Digit puluhan bernilai: angka × 10. Contoh: 3 pada 42.135 bernilai 30.',
          'Angka nol pada puluhan berarti tidak memiliki nilai puluhan.'
        ],
        example: {
          soal: 'Berapakah nilai dari digit 7 pada posisi puluhan di bilangan 12.375?',
          penyelesaian: 'Digit 7 berada di puluhan, maka nilainya adalah 70 🔹'
        },
        rakaHint: 'Kamar satuan adalah kamar dasar. Jangan lupakan nilai puluhan di sebelahnya ya! 🔹',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🔸',
        title: 'Ratusan dan Ribuan',
        subtitle: 'Kamar ketiga dan keempat',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Melompat ke kiri lagi, kita menemukan kamar Ratusan (digit ketiga dari kanan) yang bernilai ratusan, dan kamar Ribuan (digit keempat dari kanan) yang bernilai ribuan.',
        keyPoints: [
          'Digit ratusan bernilai: angka × 100. Contoh: 2 pada 42.235 bernilai 200.',
          'Digit ribuan bernilai: angka × 1.000. Contoh: 6 pada 46.125 bernilai 6.000.',
          'Titik pemisah ribuan selalu diletakkan tepat di sebelah kiri ratusan.'
        ],
        example: {
          soal: 'Tentukan nilai dari digit 4 pada ratusan di bilangan 75.430!',
          penyelesaian: 'Digit 4 berada di ratusan, maka nilainya adalah 400 🔸'
        },
        rakaHint: 'Ingat! Pemisah titik membatasi kamar ratusan dengan kamar ribuan! 🔸',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '👑',
        title: 'Kamar Puluh Ribuan',
        subtitle: 'Kamar terbesar tingkat kelas 5',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Kamar kelima dari kanan adalah kamar Puluh Ribuan. Digit di posisi ini memiliki nilai yang sangat besar karena dikalikan dengan sepuluh ribu. Ini adalah kamar nilai tempat terbesar untuk tingkat kelas 5.',
        keyPoints: [
          'Digit puluh ribuan bernilai: angka × 10.000.',
          'Contoh: angka 8 pada bilangan 85.120 memiliki nilai 80.000.',
          'Membaca bilangan besar selalu diawali dengan menyebut kamar puluh ribuan.'
        ],
        example: {
          soal: 'Berapakah nilai dari digit 9 pada puluh ribuan di bilangan 93.450?',
          penyelesaian: 'Digit 9 berada di puluh ribuan, sehingga bernilai 90.000 👑'
        },
        rakaHint: 'Kamar puluh ribuan bagaikan raja angka di tingkat SD kelas 5! Keren kan! 👑',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Mari Berlatih Nilai Tempat',
        subtitle: 'Contoh lengkap dan cara mengerjakan',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita satukan semua kamar apartemen angka ini dalam satu latihan lengkap agar kamu menjadi ahli nilai tempat bilangan cacah besar.',
        keyPoints: [
          'Tulis bilangan bersusun secara horizontal.',
          'Uraikan setiap digit dari paling kiri ke kanan.',
          'Jumlahkan semua nilai tempat untuk membuktikan kebenaran angka.'
        ],
        example: {
          soal: 'Uraikan nilai tempat dari bilangan 67.245!',
          penyelesaian: '67.245 = 6 puluh ribuan (60.000) + 7 ribuan (7.000) + 2 ratusan (200) + 4 puluhan (40) + 5 satuan (5) ✅'
        },
        rakaHint: 'Penjumlahan dari semua nilai tempat di atas akan menghasilkan angka semula: 60.000 + 7.000 + 200 + 40 + 5 = 67.245! 😉',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman & Kuis Mini',
        subtitle: 'Kamu telah menyelesaikan Pertemuan 1!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Selamat! Kamu telah menguasai cara membaca, menulis, dan membedakan nilai tempat hingga 100.000. Kamu siap untuk melangkah ke tantangan membandingkan angka besar.',
        keyPoints: [
          'Membaca angka besar dibantu dengan tanda titik pemisah ribuan.',
          'Nilai tempat dari kanan: Satuan, Puluhan, Ratusan, Ribuan, Puluh Ribuan.',
          'Selalu teliti meletakkan digit nol sebagai penahan nilai tempat kosong.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Tuliskan angka "lima puluh empat ribu seratus delapan"!',
          penyelesaian: 'Ditulis menjadi: 54.108 🏆'
        },
        rakaHint: 'Hebat sekali! Istirahat sebentar, lalu mari kita lanjut ke Pertemuan 2 ya! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '🔍',
        title: 'Membandingkan Bilangan',
        subtitle: 'Mencari tahu siapa yang menang',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Dalam kehidupan sehari-hari, kita sering membandingkan ukuran hasil panen atau harga barang untuk mencari yang lebih banyak atau murah. Membandingkan bilangan besar berarti membandingkan nilainya.',
        keyPoints: [
          'Membandingkan membantu kita mengurutkan data terkecil ke terbesar.',
          'Kita selalu melihat digit dari nilai tempat terbesar terlebih dahulu.',
          'Jika digit pertama sama, kita bergeser melihat digit di sebelah kanannya.'
        ],
        example: {
          soal: 'Pak Tani memanen 45.000 kg padi dan Pak Joko 43.000 kg. Siapa yang panen lebih banyak?',
          penyelesaian: 'Pak Tani (45.000 kg) memanen lebih banyak karena 45.000 > 43.000 ⚖️'
        },
        rakaHint: 'Sama seperti timbangan, kita ingin mencari sisi mana yang lebih berat nilainya! ⚖️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '⚖️',
        title: 'Simbol Perbandingan',
        subtitle: 'Tanda panah pembanding',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Matematika menggunakan simbol-simbol khusus agar penulisan perbandingan menjadi singkat dan mudah dipahami di seluruh dunia.',
        keyPoints: [
          'Simbol > dibaca: "lebih besar dari". Contoh: 80.000 > 70.000.',
          'Simbol < dibaca: "lebih kecil dari". Contoh: 45.000 < 50.000.',
          'Simbol = dibaca: "sama dengan". Contoh: 25.000 = 25.000.'
        ],
        example: {
          soal: 'Bandingkan angka 65.300 dengan 65.400 menggunakan simbol yang tepat!',
          penyelesaian: 'Ditulis menjadi: 65.300 < 65.400 ⚖️'
        },
        rakaHint: 'Trik Raka: Bayangkan simbol > dan < adalah mulut buaya lapar yang selalu ingin mencaplok angka yang bernilai lebih besar! 🐊',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🥇',
        title: 'Mulai dari Digit Kiri',
        subtitle: 'Melihat nilai tempat tertinggi',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Langkah pertama membandingkan dua bilangan cacah besar adalah membandingkan digit puluh ribuan (paling kiri). Digit puluh ribuan menentukan nilai keseluruhan secara dominan.',
        keyPoints: [
          'Bandingkan angka pertama (puluh ribuan).',
          'Contoh: 85.000 dengan 79.000. Angka 8 > 7.',
          'Maka otomatis 85.000 > 79.000, tidak peduli angka belakangnya.'
        ],
        example: {
          soal: 'Bandingkan 91.000 dengan 89.900!',
          penyelesaian: 'Digit kiri 9 > 8, jadi 91.000 > 89.900 ✅'
        },
        rakaHint: 'Jangan tertipu angka sembilan yang banyak di belakang! Angka paling depan adalah penentu utama! 👑',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '🔄',
        title: 'Jika Digit Pertama Sama',
        subtitle: 'Bergeser satu langkah ke kanan',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Bagaimana jika digit puluh ribuan bernilai sama? Jangan bingung! Kita tinggal bergeser ke kanan ke digit ribuan. Jika masih sama, bergeser lagi ke ratusan, puluhan, hingga satuan.',
        keyPoints: [
          'Bila puluh ribuan sama, bandingkan digit ribuan.',
          'Bila ribuan sama, bandingkan digit ratusan.',
          'Proses berlanjut hingga menemukan angka yang berbeda.'
        ],
        example: {
          soal: 'Bandingkan bilangan 54.350 dengan 54.380!',
          content: 'Puluh ribuan (5=5), ribuan (4=4), ratusan (3=3), puluhan (5 < 8).',
          penyelesaian: 'Karena 5 < 8 pada puluhan, maka 54.350 < 54.380 🔄'
        },
        rakaHint: 'Jadilah seperti detektif yang memeriksa satu per satu kamar angka secara berurutan! 🕵️',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📈',
        title: 'Mengurutkan dari Terkecil',
        subtitle: 'Menyusun tangga naik',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Setelah mahir membandingkan, kita bisa mengurutkan sekumpulan bilangan acak. Mengurutkan dari yang terkecil berarti menyusun bilangan dari nilai paling kecil ke nilai yang paling besar.',
        keyPoints: [
          'Cari bilangan dengan nilai paling kecil terlebih dahulu sebagai awal.',
          'Coret bilangan yang sudah dipilih agar tidak membingungkan.',
          'Lanjutkan memilih bilangan terkecil berikutnya hingga habis.'
        ],
        example: {
          soal: 'Urutkan bilangan berikut dari terkecil: 35.000, 12.000, 24.000!',
          penyelesaian: 'Urutan dari terkecil: 12.000, 24.000, 35.000 📈'
        },
        rakaHint: 'Menyusun dari terkecil itu seperti menaiki tangga sekolah, dari anak tangga terbawah naik ke atas! 🧗',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '📉',
        title: 'Mengurutkan dari Terbesar',
        subtitle: 'Menyusun tangga turun',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Sebaliknya, mengurutkan dari terbesar berarti menyusun bilangan mulai dari nilai paling besar ke nilai yang paling kecil. Ini sering dipakai untuk menyusun peringkat pemenang lomba.',
        keyPoints: [
          'Pilihlah bilangan dengan nilai tertinggi sebagai urutan pertama.',
          'Bandingkan sisa bilangan yang ada untuk mencari yang terbesar berikutnya.',
          'Susun dengan pemisah tanda koma (,).'
        ],
        example: {
          soal: 'Urutkan bilangan berikut dari terbesar: 78.000, 95.000, 82.000!',
          penyelesaian: 'Urutan dari terbesar: 95.000, 82.000, 78.000 📉'
        },
        rakaHint: 'Mengurutkan dari terbesar seperti berseluncur turun dari puncak perosotan tinggi ke bawah! 🎢',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '📏',
        title: 'Garis Bilangan Besar',
        subtitle: 'Visualisasi posisi angka',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Garis bilangan adalah garis lurus mendatar yang memuat titik-titik koordinat angka. Semakin ke kanan letak suatu bilangan pada garis bilangan, nilainya akan selalu semakin besar.',
        keyPoints: [
          'Garis bilangan berjalan secara teratur dari kiri (kecil) ke kanan (besar).',
          'Jarak antar titik pada garis bilangan harus sama besar.',
          'Contoh: 10.000 -> 20.000 -> 30.000.'
        ],
        example: {
          soal: 'Pada garis bilangan, di sebelah mana posisi 85.000 jika dibandingkan dengan 80.000?',
          penyelesaian: 'Angka 85.000 terletak di sebelah kanan angka 80.000 karena nilainya lebih besar 📏'
        },
        rakaHint: 'Garis bilangan membantu kita memvisualisasikan jarak antar angka besar dengan mudah! 📏',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🏃',
        title: 'Pola Bilangan (Deret)',
        subtitle: 'Angka yang meloncat secara teratur',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Pola bilangan adalah susunan angka yang memiliki aturan lompatan tertentu yang tetap. Kita bisa menemukan angka yang hilang dengan menghitung selisih atau pola lompatannya.',
        keyPoints: [
          'Pola naik: angka ditambahkan dengan nilai yang sama. Contoh: +5.000.',
          'Pola turun: angka dikurangi dengan nilai yang sama. Contoh: -10.000.',
          'Hitung selisih dua angka berdekatan untuk mengetahui aturan lompatan.'
        ],
        example: {
          soal: 'Lengkapi pola bilangan berikut: 20.000, 40.000, ..., 80.000!',
          penyelesaian: 'Selisih 40.000 - 20.000 = 20.000 (lompatan +20.000).\nAngka kosong = 40.000 + 20.000 = 60.000 🏃'
        },
        rakaHint: 'Temukan kunci lompatannya dengan mengurangkan angka kedua dengan angka pertama! 🔑',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Contoh Soal Mengurutkan',
        subtitle: 'Latihan lengkap dan pembahasan',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita uji pemahaman kita tentang membandingkan dan mengurutkan deret pola bilangan dengan soal yang sering muncul di kuis sekolah.',
        keyPoints: [
          'Baca perintah dengan cermat: dari terkecil atau terbesar.',
          'Gunakan teknik mencoret untuk menghindari penulisan ganda.',
          'Periksa kembali urutan angka terakhir sebelum mengumpulkan.'
        ],
        example: {
          soal: 'Urutkan hasil panen 4 petani berikut dari yang paling sedikit: Petani A (72.500 kg), Petani B (72.100 kg), Petani C (73.000 kg), Petani D (72.050 kg)!',
          penyelesaian: 'Bandingkan nilai tempat: 72.100 < 72.050? Salah. 72.050 < 72.100 < 72.500 < 73.000.\nJadi urutannya: Petani D (72.050 kg), Petani B (72.100 kg), Petani A (72.500 kg), Petani C (73.000 kg) ✅'
        },
        rakaHint: 'Sabar dan teliti! Membandingkan ratusan pada angka puluh ribuan memang membutuhkan kejelian ekstra! 🕵️',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Pertemuan 2',
        subtitle: 'Kamu siap untuk lanjut ke Pertemuan 3!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Luar biasa! Kamu telah berhasil menaklukkan materi perbandingan dan pengurutan bilangan cacah besar. Pengetahuan ini sangat penting untuk menyortir barang bukti dalam investigasi kasus.',
        keyPoints: [
          'Simbol perbandingan: > (lebih besar), < (lebih kecil), dan = (sama dengan).',
          'Perbandingan dilakukan dari digit paling kiri (puluh ribuan) ke kanan.',
          'Pola bilangan besar dibentuk oleh lompatan penjumlahan/pengurangan yang tetap.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Lengkapi deret: 95.000, 90.000, 85.000, ..., 75.000!',
          penyelesaian: 'Aturan lompatan adalah dikurangi 5.000. Maka angka yang hilang adalah 80.000 🏆'
        },
        rakaHint: 'Kamu melakukan pekerjaan yang hebat! Ayo minum air putih dulu, lalu kita selesaikan Pertemuan 3! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '➕',
        title: 'Penjumlahan Bersusun',
        subtitle: 'Menggabungkan bilangan besar dengan cepat',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Penjumlahan bersusun pendek adalah metode terbaik untuk menjumlahkan angka puluh ribuan. Kunci utamanya adalah meluruskan digit angka sesuai dengan nilai tempatnya (satuan lurus dengan satuan, dll.).',
        keyPoints: [
          'Tulis bilangan pertama di atas, bilangan kedua di bawahnya secara sejajar.',
          'Lakukan penjumlahan selalu dari digit paling kanan (satuan) ke kiri.',
          'Bila hasil penjumlahan suatu posisi >= 10, simpan digit puluhannya ke atas posisi sebelah kiri.'
        ],
        example: {
          soal: 'Hitunglah penjumlahan bersusun dari 45.200 + 38.400!',
          penyelesaian: '45.200\n38.400 +\n-------\n83.600 (angka 5+8=13, simpan 1 ke atas angka 4 sehingga 1+4+3=8) ➕'
        },
        rakaHint: 'Jangan lupa menambahkan angka "simpanan" yang kamu letakkan di atas digit kirinya ya! 🐥',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '➖',
        title: 'Pengurangan Bersusun',
        subtitle: 'Mengurangkan dengan teknik meminjam',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Pengurangan bersusun juga dilakukan dari kanan ke kiri. Jika angka atas lebih kecil dari angka bawah, kita harus "meminjam" nilai 10 dari digit sebelah kirinya.',
        keyPoints: [
          'Sejajarkan nilai tempat angka atas and bawah sebelum mengurang.',
          'Jika meminjam, kurangi nilai digit sebelah kiri sebesar 1.',
          'Angka yang meminjam akan bertambah nilainya sebesar 10.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 75.000 - 28.500!',
          penyelesaian: '75.000\n28.500 -\n-------\n46.500 (angka 0 ratusan meminjam dari ribuan 5) ➖'
        },
        rakaHint: 'Coret angka yang dipinjam dan tulis sisa nilainya di atasnya agar kamu tidak lupa! ✍️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '✖️',
        title: 'Perkalian Bersusun',
        subtitle: 'Perkalian bilangan besar',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Perkalian digunakan ketika kita membeli banyak barang dengan harga yang sama. Kita bisa menyederhanakan perkalian angka besar dengan mengalikan angka depannya, lalu menempelkan angka nol di akhir.',
        keyPoints: [
          'Kalikan angka tanpa nol terlebih dahulu.',
          'Hitung total jumlah angka nol dari kedua bilangan yang dikalikan.',
          'Tempelkan semua angka nol tersebut di bagian belakang hasil perkalian.'
        ],
        example: {
          soal: 'Pak Tani membeli 15 bibit pohon buah dengan harga masing-masing Rp6.000. Berapa total harga bibit?',
          penyelesaian: 'Hitung: 15 × 6 = 90. Jumlah nol pada 6.000 ada 3.\nTempelkan 3 nol di belakang 90 -> Rp90.000 ✖️'
        },
        rakaHint: 'Metode menempelkan nol ini sangat menghemat waktu coret-coret kertas cakar! 😉',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '➗',
        title: 'Pembagian Bersusun (Porogapit)',
        subtitle: 'Membagi rata bilangan cacah',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Pembagian porogapit digunakan untuk membagi bilangan besar secara adil ke beberapa kelompok. Kita membagi angka dari digit paling kiri secara bertahap ke kanan.',
        keyPoints: [
          'Tulis bilangan yang dibagi di dalam kurung porogapit, dan pembagi di luar.',
          'Bagi angka dari kiri, tulis hasil bagi di atas, lalu kalikan ke bawah.',
          'Kurangkan dan turunkan digit berikutnya hingga hasil akhirnya nol.'
        ],
        example: {
          soal: 'Bagi rata 72.000 kg pupuk ke 8 desa tani. Berapa kg pupuk per desa?',
          penyelesaian: '72 ÷ 8 = 9. Tiga angka nol langsung dipindahkan ke atas hasil bagi -> 9.000 kg ➗'
        },
        rakaHint: 'Bila angka di belakang hanya nol, kamu bisa langsung memindahkannya ke hasil atas tanpa menghitung ke bawah! Cepat kan! ⚡',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🔄',
        title: 'Hitung Campuran (KABATAKU)',
        subtitle: 'Aturan urutan pengerjaan',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Ketika sebuah soal memiliki beberapa operasi sekaligus (tambah, kurang, kali, bagi), kita harus mengikuti aturan urutan operasi matematika yang disebut KABATAKU.',
        keyPoints: [
          'KA-BA (Kali-Bagi) setingkat, dikerjakan terlebih dahulu dari kiri.',
          'TA-KU (Tambah-Kurang) setingkat, dikerjakan setelah kali-bagi selesai.',
          'Operasi di dalam tanda kurung () selalu dikerjakan pertama kali.'
        ],
        example: {
          soal: 'Hitunglah hasil dari: 50.000 - 3 × 12.000!',
          penyelesaian: 'Dahulukan perkalian: 3 × 12.000 = 36.000.\nLakukan pengurangan: 50.000 - 36.000 = 14.000 🔄'
        },
        rakaHint: 'Ingat! Perkalian dan pembagian adalah "kakak" yang harus didahulukan daripada penjumlahan dan pengurangan! 🧑‍🤝‍🧑',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '💵',
        title: 'Mengenal Nominal Uang',
        subtitle: 'Rupiah dalam kehidupan nyata',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Uang Rupiah menggunakan simbol Rp di depan angka dan tanpa spasi. Kita harus terbiasa menuliskan dan menghitung uang kertas ratusan, ribuan, dan puluh ribuan.',
        keyPoints: [
          'Simbol mata uang Indonesia ditulis: Rp (R besar, p kecil).',
          'Penulisan formal menyertakan ,00 di belakang sebagai penanda sen.',
          'Contoh: Rp55.000,00 dibaca "lima puluh lima ribu rupiah".'
        ],
        example: {
          soal: 'Tuliskan nominal "delapan puluh empat ribu lima ratus rupiah" dengan simbol Rp!',
          penyelesaian: 'Ditulis menjadi: Rp84.500,00 💵'
        },
        rakaHint: 'Hati-hati, tanda titik digunakan untuk ribuan, sedangkan tanda koma untuk sen desimal! 🕵️',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🛍️',
        title: 'Menghitung Belanja & Kembalian',
        subtitle: 'Aplikasi matematika uang',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Saat berbelanja, kita menghitung total harga barang yang dibeli (penjumlahan/perkalian). Jika uang kita lebih besar dari total harga, kita akan menerima uang kembalian (pengurangan).',
        keyPoints: [
          'Total Belanja = Harga barang A + Harga barang B + ...',
          'Kembalian = Uang yang diserahkan - Total Belanja.',
          'Jika uang pas, maka kembaliannya adalah Rp0.'
        ],
        example: {
          soal: 'Sena membayar belanjaan seharga Rp75.000 menggunakan satu lembar uang Rp100.000. Berapa kembaliannya?',
          penyelesaian: 'Kembalian = Rp100.000 - Rp75.000 = Rp25.000 🛍️'
        },
        rakaHint: 'Selalu hitung ulang uang kembalianmu sebelum meninggalkan kasir toko ya! 😉',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🌾',
        title: 'Soal Cerita Pertanian',
        subtitle: 'Menyelesaikan masalah di Desa Padi',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Mari kita bantu Pak Tani di sawah dengan menerapkan hitung campuran. Soal cerita mengharuskan kita mencari informasi penting dan merangkumnya menjadi persamaan.',
        keyPoints: [
          'Baca soal pelan-pelan untuk memahami cerita.',
          'Tuliskan operasi matematika yang diperlukan.',
          'Hitung secara bertahap sesuai aturan KABATAKU.'
        ],
        example: {
          soal: 'Pak Tani memanen 20 karung beras. Setiap karung beratnya 50 kg. Sebanyak 300 kg beras dibagikan ke warga desa. Berapa kg beras yang tersisa?',
          penyelesaian: 'Total Panen = 20 × 50 = 1.000 kg.\nSisa Beras = 1.000 - 300 = 700 kg beras 🌾'
        },
        rakaHint: 'Sangat mudah kan jika kita mengerjakannya langkah demi langkah secara runtut! 🌾',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Cara Mengerjakan Soal Kompleks',
        subtitle: 'Langkah penyelesaian terperinci',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita kerjakan soal hitung campuran uang yang melibatkan perkalian, penjumlahan, dan pengurangan sekaligus.',
        keyPoints: [
          'Langkah 1: Kalikan harga barang per unit dengan jumlahnya.',
          'Langkah 2: Jumlahkan seluruh total belanjaan.',
          'Langkah 3: Kurangkan uang pembayaran dengan total belanja untuk kembalian.'
        ],
        example: {
          soal: 'Rara membeli 2 buah sabit (masing-masing Rp20.000) dan 1 pacul (Rp35.000). Ia membayar dengan uang Rp100.000. Berapa kembaliannya?',
          penyelesaian: 'Total Belanja = (2 × Rp20.000) + Rp35.000 = Rp40.000 + Rp35.000 = Rp75.000.\nKembalian = Rp100.000 - Rp75.000 = Rp25.000 ✅'
        },
        rakaHint: 'Gunakan tanda kurung () untuk memisahkan perkalian harga agar perhitunganmu tidak tercampur aduk! 📝',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Bab 1',
        subtitle: 'Selamat! Kamu siap memulai penyelidikan kasus!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Luar biasa! Kamu telah menyelesaikan 30 halaman materi Bilangan Cacah s.d. 100.000. Sekarang kamu adalah ahli angka besar yang siap membantu Detektif Sena & Detektif Rara di Lumbung Desa Padi!',
        keyPoints: [
          'Kamu sudah bisa membaca, menulis, dan menguraikan nilai tempat hingga 100.000.',
          'Kamu sudah bisa membandingkan dan mengurutkan pola deret angka.',
          'Kamu menguasai hitung campuran bersusun dan perhitungan uang kembalian.'
        ],
        example: {
          soal: '🎯 Tantangan Detektif: Berapa kembalian dari belanja 5 kantong benih (masing-masing Rp15.000) jika membayar dengan Rp80.000?',
          penyelesaian: 'Total = 5 × 15.000 = 75.000. Kembalian = 80.000 - 75.000 = Rp5.000 🏆'
        },
        rakaHint: 'Selamat menyelidiki Kasus 1! Kerahkan semua ilmumu dan kumpulkan bukti terbanyak! 🚀',
        svgType: 'summary'
      }
    ]
  },

  // ==========================================
  // BAB 2: KPK DAN FPB
  // ==========================================
  "c5-2": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '⚖️',
        title: 'Kelipatan Bilangan',
        subtitle: 'Lompatan angka yang teratur',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Selamat datang di Bab KPK dan FPB! Kita mulai dengan belajar Kelipatan. Kelipatan suatu bilangan adalah hasil perkalian bilangan tersebut dengan bilangan bulat positif (1, 2, 3, 4, ...).',
        keyPoints: [
          'Kelipatan diperoleh dengan mengalikan angka dasar secara berurutan.',
          'Contoh kelipatan 3: 3, 6, 9, 12, 15, 18, 21, dan seterusnya.',
          'Hasil kelipatan selalu bertambah sebesar nilai angka dasarnya.'
        ],
        example: {
          soal: 'Tuliskan lima kelipatan pertama dari bilangan 5!',
          penyelesaian: '5 × 1 = 5, 5 × 2 = 10, 5 × 3 = 15, 5 × 4 = 20, 5 × 5 = 25. Jadi: 5, 10, 15, 20, 25 🌾'
        },
        rakaHint: 'Kelipatan itu mirip seperti kamu sedang menghitung loncat di permainan tapak gunung! 🏃',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '🤝',
        title: 'Kelipatan Persekutuan',
        subtitle: 'Mencari kelipatan yang kompak',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Ketika kita mencari kelipatan dari dua bilangan yang berbeda, terkadang kita akan menemukan angka hasil kelipatan yang sama. Angka yang sama inilah yang disebut Kelipatan Persekutuan.',
        keyPoints: [
          'Daftar kelipatan dari bilangan pertama dan kedua.',
          'Tandai atau lingkari angka kelipatan yang sama dari kedua daftar.',
          'Kelipatan persekutuan akan membentuk deret polanya sendiri.'
        ],
        example: {
          soal: 'Tentukan kelipatan persekutuan dari 3 dan 4 yang kurang dari 30!',
          penyelesaian: 'Kelipatan 3: 3, 6, 9, (12), 15, 18, 21, (24), 27...\nKelipatan 4: 4, 8, (12), 16, 20, (24), 28...\nKelipatan persekutuan: 12, 24 🤝'
        },
        rakaHint: 'Kelipatan persekutuan pertama adalah kunci untuk menemukan kelipatan persekutuan berikutnya (12 -> 24 -> 36)! 🕵️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '✂️',
        title: 'Faktor Bilangan',
        subtitle: 'Pembagi habis suatu angka',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Faktor bilangan adalah semua bilangan yang dapat membagi habis bilangan tersebut tanpa sisa. Jika kelipatan melipatgandakan angka, maka faktor membelah angka menjadi bagian-bagian kecil.',
        keyPoints: [
          'Faktor dicari dengan membagi bilangan tersebut dari angka 1, 2, 3, dst.',
          'Contoh: 6 ÷ 1 = 6, 6 ÷ 2 = 3. Maka faktor dari 6 adalah 1, 2, 3, dan 6.',
          'Angka yang tidak membagi habis (bersisa) bukanlah faktor.'
        ],
        example: {
          soal: 'Tentukan faktor dari bilangan 8!',
          penyelesaian: '8 bisa dibagi habis oleh 1, 2, 4, dan 8. Jadi faktornya: 1, 2, 4, 8 ✂️'
        },
        rakaHint: 'Faktor selalu berpasangan! Contoh pasangan faktor 8: (1,8) dan (2,4) karena hasil kalinya 8! 🧑‍🤝‍🧑',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📊',
        title: 'Tabel Faktor Bilangan',
        subtitle: 'Cara mudah menyusun faktor',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Menggunakan tabel perkalian atau faktor membantu kita menemukan seluruh faktor bilangan tanpa ada yang terlewat. Kita mencari dua bilangan yang jika dikalikan menghasilkan angka sasaran.',
        keyPoints: [
          'Buat tabel berbentuk huruf T.',
          'Tulis angka sasaran di bagian atas.',
          'Tulis pasangan perkalian di sisi kiri dan kanan secara berurutan.'
        ],
        example: {
          soal: 'Buatlah tabel faktor untuk menemukan seluruh faktor dari 12!',
          penyelesaian: 'Perkalian menghasilkan 12: 1×12, 2×6, 3×4. Jadi faktor 12 adalah: 1, 2, 3, 4, 6, 12 📊'
        },
        rakaHint: 'Jika angka perkalian di kiri dan kanan sudah bertemu (seperti 3 dan 4), pencarian faktormu selesai! 🛑',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🤝',
        title: 'Faktor Persekutuan',
        subtitle: 'Pembagi yang sama untuk bersama',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Faktor Persekutuan adalah faktor-faktor yang bernilai sama dari dua bilangan atau lebih. Angka-angka ini bisa membagi habis kedua bilangan tersebut sekaligus.',
        keyPoints: [
          'Cari seluruh faktor dari bilangan pertama dan kedua.',
          'Cari angka yang sama dari kedua daftar faktor tersebut.',
          'Angka 1 selalu menjadi faktor persekutuan setiap bilangan.'
        ],
        example: {
          soal: 'Tentukan faktor persekutuan dari 12 dan 18!',
          penyelesaian: 'Faktor 12: (1), (2), (3), 4, (6), 12.\nFaktor 18: (1), (2), (3), (6), 9, 18.\nFaktor persekutuannya: 1, 2, 3, 6 🤝'
        },
        rakaHint: 'Faktor persekutuan sangat penting untuk membagi barang secara rata kepada beberapa orang! 🍎',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '🌱',
        title: 'Bilangan Prima & Faktor Prima',
        subtitle: 'Angka istimewa pembentuk bilangan',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Bilangan Prima adalah bilangan yang hanya memiliki 2 faktor, yaitu angka 1 dan dirinya sendiri. Faktor Prima adalah faktor-faktor suatu bilangan yang merupakan bilangan prima.',
        keyPoints: [
          'Bilangan prima pertama: 2, 3, 5, 7, 11, 13, 17, 19, 23, ...',
          'Angka 2 adalah satu-satunya bilangan prima genap.',
          'Angka 1 bukan bilangan prima karena hanya memiliki 1 faktor.'
        ],
        example: {
          soal: 'Sebutkan faktor prima dari bilangan 12!',
          penyelesaian: 'Faktor 12 adalah 1, 2, 3, 4, 6, 12. Di antaranya yang merupakan bilangan prima adalah 2 dan 3 🌱'
        },
        rakaHint: 'Bilangan prima seperti bahan dasar pembuat semua angka lain di dunia matematika! 🧪',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🌳',
        title: 'Pohon Faktor',
        subtitle: 'Membelah angka secara prima',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Pohon Faktor adalah diagram cabang untuk menguraikan suatu bilangan menjadi perkalian bilangan prima pembentuknya. Caranya adalah membagi bilangan terus-menerus dengan bilangan prima terkecil.',
        keyPoints: [
          'Bagi bilangan dengan bilangan prima terkecil (mulai dari 2, lalu 3, dst.).',
          'Tulis hasil bagi di cabang kanan, pembagi prima di cabang kiri.',
          'Hentikan pembagian jika cabang kanan sudah menghasilkan bilangan prima.'
        ],
        example: {
          soal: 'Buatlah pohon faktor untuk bilangan 24!',
          penyelesaian: '24 dibagi 2 -> 12. 12 dibagi 2 -> 6. 6 dibagi 2 -> 3. Cabang prima terakhir adalah 3. Pembagi primanya: 2, 2, 2, 3 🌳'
        },
        rakaHint: 'Lingkari setiap bilangan prima di ujung cabang kiri dan cabang terakhir agar tidak terlewat! 🌳',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🏷️',
        title: 'Faktorisasi Prima',
        subtitle: 'Kode rahasia bilangan',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Faktorisasi Prima adalah penulisan suatu bilangan sebagai bentuk perkalian seluruh faktor primanya. Kita menggunakan pangkat jika ada faktor prima yang berulang.',
        keyPoints: [
          'Tulis perkalian semua bilangan prima dari ujung pohon faktor.',
          'Gunakan pangkat untuk penyederhanaan. Contoh: 2 × 2 × 2 ditulis 2³ (dua pangkat tiga).',
          'Contoh: Faktorisasi prima 24 adalah 2³ × 3.'
        ],
        example: {
          soal: 'Tuliskan faktorisasi prima dari bilangan 18!',
          penyelesaian: 'Pohon faktor 18: 18 = 2 × 9 = 2 × 3 × 3. Ditulis: 2 × 3² 🏷️'
        },
        rakaHint: 'Faktorisasi prima seperti sidik jari unik untuk setiap angka, tidak ada dua angka berbeda yang punya faktorisasi sama! 🕵️',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Latihan Pohon Faktor',
        subtitle: 'Mari mencoba bersama',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita asah kemampuan membuat pohon faktor dan menulis faktorisasi prima untuk angka puluh ribuan yang sederhana.',
        keyPoints: [
          'Mulailah membagi dengan angka 2 terlebih dahulu jika bilangan genap.',
          'Jika ganjil, cobalah bagi dengan angka 3, 5, atau 7.',
          'Tuliskan faktorisasi primanya dengan rapi.'
        ],
        example: {
          soal: 'Tentukan pohon faktor dan faktorisasi prima dari bilangan 40!',
          penyelesaian: '40 ÷ 2 = 20. 20 ÷ 2 = 10. 10 ÷ 2 = 5 (prima). Ujung prima: 2, 2, 2, 5. Faktorisasi: 2³ × 5 ✅'
        },
        rakaHint: 'Bila kamu mengalikan kembali faktorisasi primanya, hasilnya harus kembali ke angka awal: 2³ × 5 = 8 × 5 = 40! 😉',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Pertemuan 1',
        subtitle: 'Dasar KPK & FPB telah dikuasai!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Hebat! Kamu telah menyelesaikan Pertemuan 1 Bab 2. Menguasai kelipatan, faktor, bilangan prima, dan faktorisasi prima adalah modal utama untuk menaklukkan KPK dan FPB di pertemuan berikutnya.',
        keyPoints: [
          'Kelipatan diperoleh dengan mengalikan, faktor diperoleh dengan membagi habis.',
          'Bilangan prima hanya bisa dibagi 1 dan dirinya sendiri.',
          'Faktorisasi prima disusun menggunakan pohon faktor dan ditulis dengan pangkat.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Tuliskan faktorisasi prima dari 30!',
          penyelesaian: '30 ÷ 2 = 15. 15 ÷ 3 = 5. Ditulis: 2 × 3 × 5 🏆'
        },
        rakaHint: 'Kerja bagus kawan! Istirahatlah sejenak sebelum kita masuk ke keseruan mencari KPK! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '⏰',
        title: 'Mengenal KPK',
        subtitle: 'Kelipatan Persekutuan Terkecil',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Kelipatan Persekutuan Terkecil (KPK) adalah nilai kelipatan terkecil yang sama dari dua bilangan atau lebih. KPK sangat berguna untuk menentukan kapan jadwal atau kegiatan berkala akan terjadi bersamaan.',
        keyPoints: [
          'KPK dicari dengan membandingkan daftar kelipatan persekutuan.',
          'Pilih angka terkecil (di luar nol) yang sama.',
          'KPK selalu digunakan untuk masalah waktu dan pengulangan.'
        ],
        example: {
          soal: 'Berapakah KPK dari bilangan 4 dan 6?',
          penyelesaian: 'Kelipatan 4: 4, 8, (12), 16, 20, (24)... Kelipatan 6: 6, (12), 18, (24)... KPK = 12 ⏰'
        },
        rakaHint: 'Bayangkan dua pelari dengan kecepatan berbeda, KPK menunjukkan titik jarak di mana mereka akan sejajar lagi! 🏃',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '📜',
        title: 'Mendaftar Kelipatan',
        subtitle: 'Cara 1 mencari KPK',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Cara pertama mencari KPK adalah dengan mendaftar kelipatan masing-masing bilangan secara manual. Cara ini sangat cocok dan mudah dipahami untuk bilangan-bilangan yang nilainya kecil.',
        keyPoints: [
          'Tulis deret kelipatan masing-masing bilangan sebanyak 5-10 angka.',
          'Cari angka pertama yang muncul di kedua deret tersebut.',
          'Angka pertama yang sama itulah nilai KPK-nya.'
        ],
        example: {
          soal: 'Tentukan KPK dari 6 dan 9 dengan cara mendaftar kelipatan!',
          penyelesaian: 'Kelipatan 6: 6, 12, (18), 24, 30...\nKelipatan 9: 9, (18), 27, 36...\nKPK dari 6 dan 9 adalah 18 📜'
        },
        rakaHint: 'Metode mendaftar ini sangat aman, tetapi kurang praktis jika angka soalnya besar (seperti 45 dan 60)! 🕵️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🌳',
        title: 'KPK dengan Pohon Faktor',
        subtitle: 'Cara 2 mencari KPK',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Untuk bilangan besar, cara mendaftar kelipatan akan melelahkan. Kita bisa menggunakan Faktorisasi Prima (Pohon Faktor) dengan aturan perkalian khusus untuk menentukan KPK.',
        keyPoints: [
          'Uraikan masing-masing bilangan ke dalam faktorisasi prima.',
          'PILIH SEMUA faktor prima yang ada dari kedua bilangan.',
          'Jika ada faktor yang sama, PILIH YANG MEMILIKI PANGKAT TERBESAR.'
        ],
        example: {
          soal: 'Tentukan KPK dari 12 and 18 menggunakan faktorisasi prima!',
          penyelesaian: '12 = 2² × 3. 18 = 2 × 3².\nFaktor prima yang ada: 2 dan 3. Pangkat terbesar: 2² dan 3².\nKPK = 2² × 3² = 4 × 9 = 36 🌳'
        },
        rakaHint: 'Ingat rumus emas KPK: "Pilih semua faktor, ambil pangkat terbesar jika kembar!" 👑',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📊',
        title: 'Metode Sengkedan (Tabel)',
        subtitle: 'Cara 3 mencari KPK',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Metode Sengkedan atau tabel pembagi adalah cara cepat membagi bilangan secara bersamaan dengan bilangan prima. Metode ini sangat disukai karena ringkas dan cepat.',
        keyPoints: [
          'Tulis bilangan bersampingan di dalam tabel.',
          'Bagi kedua bilangan dengan bilangan prima secara bertahap.',
          'KPK diperoleh dengan MENGALIKAN SEMUA pembagi prima di kolom kiri.'
        ],
        example: {
          soal: 'Tentukan KPK dari 8 dan 12 dengan metode sengkedan!',
          penyelesaian: 'Bagi dengan 2 -> (4, 6). Bagi 2 -> (2, 3). Bagi 2 -> (1, 3). Bagi 3 -> (1, 1).\nPembagi kolom kiri: 2, 2, 2, 3. KPK = 2 × 2 × 2 × 3 = 24 📊'
        },
        rakaHint: 'Lakukan pembagian terus hingga baris terbawah tabel seluruhnya bernilai angka 1! 📊',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🔑',
        title: 'Ciri Soal Cerita KPK',
        subtitle: 'Membaca kode rahasia soal',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Dalam ujian, KPK sering disamarkan dalam bentuk soal cerita. Kita harus jeli mendeteksi kata-kata kunci rahasia yang menandakan bahwa soal tersebut harus diselesaikan dengan KPK.',
        keyPoints: [
          'Kata kunci: "bersamaan", "bersama lagi", "setiap ... sekali".',
          'Bertema waktu: jadwal les, alarm berbunyi, lampu berkedip, bus berangkat.',
          'Menanyakan waktu di masa depan setelah kejadian pertama.'
        ],
        example: {
          soal: 'Sebutkan kata kunci utama yang menunjukkan soal tersebut adalah soal KPK!',
          penyelesaian: 'Kata "bersamaan", "bersama-sama", "setiap ... hari sekali" 🔑'
        },
        rakaHint: 'Jika soal cerita membahas tentang jam, tanggal, hari, atau detik yang berulang, itu pasti soal KPK! ⏰',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '🚨',
        title: 'Soal Cerita: Lampu Berkedip',
        subtitle: 'Contoh kasus KPK 1',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Mari kita pecahkan soal cerita bertema lampu mercusuar pantai yang menyala secara berkala menggunakan metode KPK.',
        keyPoints: [
          'Identifikasi interval waktu masing-masing lampu.',
          'Tentukan KPK dari interval-interval waktu tersebut.',
          'Hasil KPK menunjukkan detik ke berapa mereka menyala bersama.'
        ],
        example: {
          soal: 'Lampu A berkedip setiap 6 detik. Lampu B berkedip setiap 8 detik. Kapan kedua lampu berkedip bersamaan pertama kalinya?',
          penyelesaian: 'Cari KPK dari 6 dan 8.\nKelipatan 6: 6, 12, 18, (24), 30... Kelipatan 8: 8, 16, (24), 32...\nKPK = 24. Jadi, kedua lampu berkedip bersamaan pada detik ke-24 🚨'
        },
        rakaHint: 'Sederhana sekali kan? Menghitung lampu berkedip jadi sangat mudah dengan KPK! 🚨',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '📅',
        title: 'Soal Cerita: Jadwal Bersama',
        subtitle: 'Contoh kasus KPK 2',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Kasus KPK berikutnya yang sering terjadi adalah menentukan kapan jadwal kunjungan atau latihan olahraga akan bertemu di hari yang sama.',
        keyPoints: [
          'Daftar frekuensi kunjungan masing-masing orang.',
          'Cari nilai KPK-nya.',
          'Tambahkan nilai KPK ke hari pertama untuk mencari tanggal berikutnya.'
        ],
        example: {
          soal: 'Sena mengunjungi perpus setiap 4 hari. Rara setiap 6 hari. Jika tanggal 1 Agustus mereka bertemu, tanggal berapa mereka bertemu lagi?',
          penyelesaian: 'KPK dari 4 dan 6 adalah 12.\nMereka bertemu lagi 12 hari kemudian.\nTanggal bertemu berikutnya = 1 + 12 = 13 Agustus 📅'
        },
        rakaHint: 'Bila hasil penjumlahan tanggal melebihi jumlah hari dalam sebulan, kurangkan dengan jumlah hari bulan tersebut untuk mencari tanggal bulan berikutnya! 📅',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🚌',
        title: 'Soal Cerita: Jadwal Bus',
        subtitle: 'Contoh kasus KPK 3',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Transportasi umum seperti bus di terminal Banjarmasin atau kereta memiliki jadwal keberangkatan berkala yang bisa dihitung keberangkatan bersamaannya dengan KPK.',
        keyPoints: [
          'Tentukan selisih waktu keberangkatan masing-masing bus.',
          'Hitung KPK waktu tersebut dalam satuan menit.',
          'Ubah satuan menit menjadi jam jika nilainya melebihi 60 menit.'
        ],
        example: {
          soal: 'Bus A berangkat setiap 10 menit. Bus B setiap 15 menit. Jika berangkat bersama pukul 08.00, pukul berapa mereka berangkat bersama lagi?',
          penyelesaian: 'KPK dari 10 dan 15 adalah 30 menit.\nWaktu keberangkatan bersama berikutnya = 08.00 + 30 menit = Pukul 08.30 🚌'
        },
        rakaHint: 'Selalu luruskan penulisan jam dan menit saat melakukan penjumlahan waktu ya! 🚌',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Langkah Penyelesaian KPK',
        subtitle: 'Latihan mandiri terbimbing',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita latih kemampuan menyelesaikan soal cerita KPK secara mandiri dengan mengikuti instruksi terstruktur.',
        keyPoints: [
          'Langkah 1: Tuliskan bilangan yang diketahui dari soal cerita.',
          'Langkah 2: Tentukan metode pencarian KPK (mendaftar, pohon faktor, atau sengkedan).',
          'Langkah 3: Hitung dengan teliti dan beri kesimpulan kalimat jawaban.'
        ],
        example: {
          soal: 'Ali memotong rumput setiap 8 hari. Budi setiap 12 hari. Hari ini mereka memotong bersama. Berapa hari lagi mereka memotong bersama lagi?',
          penyelesaian: 'Bilangan: 8 dan 12. Menggunakan pohon faktor:\n8 = 2³, 12 = 2² × 3. KPK = 2³ × 3 = 8 × 3 = 24.\nJadi, mereka memotong rumput bersama lagi 24 hari lagi ✅'
        },
        rakaHint: 'Kesimpulan jawaban di akhir kalimat sangat penting dalam ujian esai sekolah! 📝',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Pertemuan 2',
        subtitle: 'KPK telah berhasil kamu taklukkan!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Selamat! Kamu telah menyelesaikan Pertemuan 2. Sekarang kamu sudah memahami konsep KPK, metode pencariannya, serta penerapannya untuk memecahkan soal cerita waktu bersamaan.',
        keyPoints: [
          'KPK adalah kelipatan terkecil yang sama dari beberapa bilangan.',
          'Metode mencari KPK: Mendaftar kelipatan, Faktorisasi prima (ambil pangkat terbesar), atau Sengkedan.',
          'Soal cerita KPK ditandai oleh kata kunci "bersamaan" dan berkaitan dengan jadwal waktu.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Tentukan KPK dari 15 dan 20!',
          penyelesaian: '15 = 3 × 5. 20 = 2² × 5. KPK = 2² × 3 × 5 = 4 × 3 × 5 = 60 🏆'
        },
        rakaHint: 'Satu langkah lagi menuju akhir Bab 2! Mari kita pelajari FPB di pertemuan berikutnya! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '⚖️',
        title: 'Mengenal FPB',
        subtitle: 'Faktor Persekutuan Terbesar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Faktor Persekutuan Terbesar (FPB) adalah nilai faktor terbesar yang sama dari dua bilangan atau lebih. Berbeda dengan KPK yang melipatgandakan waktu, FPB digunakan untuk membagi sesuatu secara adil.',
        keyPoints: [
          'FPB dicari dengan membandingkan daftar faktor pembagi yang sama.',
          'Pilih angka terbesar dari faktor persekutuan tersebut.',
          'FPB digunakan untuk masalah pembagian merata dan pengelompokan.'
        ],
        example: {
          soal: 'Berapakah FPB dari bilangan 12 dan 18?',
          penyelesaian: 'Faktor 12: 1, 2, 3, 4, (6), 12. Faktor 18: 1, 2, 3, (6), 9, 18. FPB = 6 ⚖️'
        },
        rakaHint: 'FPB membantu kita membagi sekumpulan benda ke beberapa wadah dengan jumlah isi yang sama banyak! ⚖️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '📜',
        title: 'Mendaftar Faktor',
        subtitle: 'Cara 1 mencari FPB',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Cara pertama mencari FPB adalah dengan mendaftar semua faktor pembagi dari masing-masing bilangan secara manual menggunakan tabel faktor.',
        keyPoints: [
          'Tulis seluruh faktor pembagi dari bilangan pertama.',
          'Tulis seluruh faktor pembagi dari bilangan kedua.',
          'Temukan angka terbesar yang muncul di kedua daftar faktor tersebut.'
        ],
        example: {
          soal: 'Tentukan FPB dari 20 dan 30 dengan cara mendaftar faktor!',
          penyelesaian: 'Faktor 20: 1, 2, 4, 5, (10), 20.\nFaktor 30: 1, 2, 3, 5, 6, (10), 15, 30.\nFPB dari 20 dan 30 adalah 10 📜'
        },
        rakaHint: 'Pastikan tidak ada faktor pembagi yang tertinggal saat mendaftar ya! 🕵️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🌳',
        title: 'FPB dengan Pohon Faktor',
        subtitle: 'Cara 2 mencari FPB',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Untuk bilangan besar, metode mendaftar faktor akan memakan waktu. Kita bisa menggunakan Faktorisasi Prima (Pohon Faktor) dengan aturan pemilihan faktor prima khusus untuk FPB.',
        keyPoints: [
          'Uraikan masing-masing bilangan ke dalam faktorisasi prima.',
          'PILIH HANYA FAKTOR PRIMA YANG SAMA (ADA DI KEDUA BILANGAN).',
          'Dari faktor yang sama tersebut, PILIH YANG MEMILIKI PANGKAT TERKECIL.'
        ],
        example: {
          soal: 'Tentukan FPB dari 24 dan 36 menggunakan faktorisasi prima!',
          penyelesaian: '24 = 2³ × 3. 36 = 2² × 3².\nFaktor yang sama: 2 dan 3. Pangkat terkecil: 2² dan 3.\nFPB = 2² × 3 = 4 × 3 = 12 🌳'
        },
        rakaHint: 'Ingat rumus emas FPB: "Ambil hanya faktor yang sama, pilih pangkat paling kecil!" 👑',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📊',
        title: 'Sengkedan untuk FPB',
        subtitle: 'Cara 3 mencari FPB',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Metode sengkedan juga bisa digunakan untuk mencari FPB. Caranya hampir sama dengan KPK, namun ada aturan penandaan khusus untuk pembagi prima yang bisa membagi kedua angka sekaligus.',
        keyPoints: [
          'Buat tabel sengkedan untuk kedua bilangan.',
          'Bila pembagi prima bisa membagi KEDUA bilangan sekaligus, LINGKARI pembagi tersebut.',
          'FPB diperoleh dengan MENGALIKAN HANYA PEMBAGI PRIMA YANG DILINGKARI.'
        ],
        example: {
          soal: 'Tentukan FPB dari 16 dan 24 dengan metode sengkedan!',
          penyelesaian: 'Bagi 2 -> (8, 12) *lingkari 2. Bagi 2 -> (4, 6) *lingkari 2. Bagi 2 -> (2, 3) *lingkari 2. Bagi 2 -> (1, 3). Bagi 3 -> (1, 1).\nPembagi dilingkari: 2, 2, 2. FPB = 2 × 2 × 2 = 8 📊'
        },
        rakaHint: 'Hanya lingkari pembagi prima jika semua angka di baris tersebut berhasil dibagi habis! 📊',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🔑',
        title: 'Ciri Soal Cerita FPB',
        subtitle: 'Membaca kode rahasia soal',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Sama seperti KPK, FPB juga sering disamarkan dalam soal cerita. Kita bisa mengenali soal FPB dengan mencari kata-kata kunci khas tentang pembagian adil.',
        keyPoints: [
          'Kata kunci: "paling banyak", "sama banyak", "secara rata", "sama rata".',
          'Bertema pembagian barang: membagikan buah, permen, bibit tanaman, alat tulis.',
          'Menanyakan jumlah orang atau wadah terbanyak yang dibutuhkan.'
        ],
        example: {
          soal: 'Sebutkan kata kunci utama yang menunjukkan soal tersebut adalah soal FPB!',
          penyelesaian: 'Kata "paling banyak", "sama banyak", "dibagi rata" 🔑'
        },
        rakaHint: 'Jika soal cerita menanyakan jumlah kelompok atau orang terbanyak untuk membagi barang, itu pasti soal FPB! 🍎',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '🍬',
        title: 'Soal Cerita: Membagi Permen',
        subtitle: 'Contoh kasus FPB 1',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Mari kita bantu Sena & Rara memecahkan soal cerita pembagian permen dan cokelat secara adil kepada teman-temannya menggunakan FPB.',
        keyPoints: [
          'Tuliskan jumlah masing-masing barang yang akan dibagikan.',
          'Hitung FPB dari jumlah barang-barang tersebut.',
          'Hasil FPB menunjukkan jumlah anak terbanyak yang bisa menerima.'
        ],
        example: {
          soal: 'Ibu memiliki 12 permen dan 18 cokelat. Permen dan cokelat akan dibagikan kepada beberapa anak sama banyak. Berapa anak terbanyak yang bisa menerima?',
          penyelesaian: 'Cari FPB dari 12 dan 18.\nFaktor 12: 1, 2, 3, 4, (6), 12. Faktor 18: 1, 2, 3, (6), 9, 18.\nFPB = 6. Jadi, anak terbanyak yang bisa menerima adalah 6 anak 🍬'
        },
        rakaHint: 'Sangat mudah! Dengan FPB, pembagian bingkisan ulang tahun jadi adil tanpa ada yang berebut! 🍬',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '💐',
        title: 'Soal Cerita: Menata Bunga',
        subtitle: 'Contoh kasus FPB 2',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'FPB juga digunakan untuk menata dekorasi secara rapi dan seimbang, seperti menata beberapa jenis bunga ke dalam vas dengan komposisi yang sama.',
        keyPoints: [
          'Tentukan FPB untuk mencari jumlah vas bunga terbanyak.',
          'Bagi jumlah bunga dengan hasil FPB untuk mengetahui isi setiap vas.',
          'Vas = FPB. Isi vas = jumlah bunga ÷ FPB.'
        ],
        example: {
          soal: 'Rara memiliki 24 bunga mawar dan 36 bunga melati. Ia ingin menatanya di beberapa vas sama banyak. Berapa vas terbanyak yang dibutuhkan?',
          penyelesaian: 'Cari FPB dari 24 and 36.\n24 = 2³ × 3, 36 = 2² × 3².\nFPB = 2² × 3 = 12.\nJadi, vas terbanyak yang dibutuhkan adalah 12 vas 💐'
        },
        rakaHint: 'Dalam 12 vas tersebut, masing-masing berisi 2 mawar (24÷12) dan 3 melati (36÷12) secara rata! 💐',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🍊',
        title: 'Soal Cerita: Keranjang Buah',
        subtitle: 'Contoh kasus FPB 3',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Dalam perdagangan buah, mengemas buah campuran ke dalam beberapa wadah dengan isi seimbang membutuhkan perhitungan FPB agar kemasannya seragam.',
        keyPoints: [
          'Identifikasi berat atau jumlah buah yang akan dikemas.',
          'Hitung FPB untuk mencari jumlah wadah/keranjang maksimum.',
          'Pastikan hasil pembagian jumlah buah dengan keranjang adalah bilangan bulat.'
        ],
        example: {
          soal: 'Pak Tani memiliki 40 kg jeruk dan 60 kg mangga. Buah dikemas ke dalam beberapa keranjang secara rata. Berapa keranjang terbanyak yang dibutuhkan?',
          penyelesaian: 'Cari FPB dari 40 dan 60.\nFPB dari 40 dan 60 adalah 20.\nJadi, keranjang terbanyak yang dibutuhkan adalah 20 keranjang 🍊'
        },
        rakaHint: 'Setiap keranjang akan berisi 2 kg jeruk (40÷20) dan 3 kg mangga (60÷20)! Sangat seimbang! 🍊',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '⚔️',
        title: 'Perbedaan KPK vs FPB',
        subtitle: 'Trik cepat membedakan soal cerita',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Banyak siswa yang bingung membedakan kapan harus memakai KPK atau FPB saat ujian. Mari kita pelajari tabel perbandingan trik cepat agar kamu tidak pernah keliru lagi.',
        keyPoints: [
          'KPK = Tentang WAKTU, pengulangan, dan masa depan (menjawab "Kapan?").',
          'FPB = Tentang PEMBAGIAN, pengelompokan barang (menjawab "Berapa banyak wadah/orang?").',
          'Nilai hasil akhir: KPK selalu lebih besar dari angka soal, FPB selalu lebih kecil.'
        ],
        example: {
          soal: 'Ali les tiap 3 hari, Budi tiap 4 hari. Mereka punya 12 permen & 16 cokelat untuk dibagi. Mana yang KPK dan mana yang FPB?',
          penyelesaian: 'Jadwal les Ali & Budi -> Waktu (KPK dari 3 & 4 = 12 hari).\nMembagi permen & cokelat -> Pembagian barang (FPB dari 12 & 16 = 4 anak) ⚔️'
        },
        rakaHint: 'Trik Raka: Ingat saja kata kuncinya! Waktu = KPK, Barang/Bagi = FPB! 🔑',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Bab 2',
        subtitle: 'Selamat! Kamu siap menghadapi Boss Fight!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Luar biasa! Kamu telah menyelesaikan 30 halaman materi KPK dan FPB dengan sangat baik. Sekarang kamu adalah ahli kelipatan dan faktor yang siap membantu memecahkan misteri di Kalimantan!',
        keyPoints: [
          'FPB adalah faktor persekutuan terbesar, dicari dengan pangkat terkecil dari faktor prima yang sama.',
          'KPK digunakan untuk menyamakan waktu, FPB digunakan untuk membagi barang secara rata.',
          'Kamu sudah siap meluncur ke penyelidikan Kasus 2!'
        ],
        example: {
          soal: '🎯 Tantangan Detektif: Cari FPB dan KPK dari 8 dan 10!',
          penyelesaian: 'FPB = 2. KPK = 40. Nilai KPK - FPB = 40 - 2 = 38 🏆'
        },
        rakaHint: 'Selamat bertualang di Kasus 2 Kalimantan! Gunakan perahu patrolimu dan pecahkan misteri pesut dengan cerdas! 🚀',
        svgType: 'summary'
      }
    ]
  },

  // ==========================================
  // BAB 3: OPERASI HITUNG PECAHAN
  // ==========================================
  "c5-3": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '🍰',
        title: 'Mengingat Pecahan',
        subtitle: 'Pembilang di atas, penyebut di bawah',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Selamat datang di Bab Operasi Hitung Pecahan! Pecahan digunakan untuk menyatakan bagian dari satu kesatuan yang utuh. Contohnya, satu loyang kue martabak manis yang dipotong menjadi beberapa bagian sama besar.',
        keyPoints: [
          'Pecahan ditulis dalam bentuk a/b.',
          'Angka bagian atas (a) disebut Pembilang (menunjukkan bagian yang kita ambil).',
          'Angka bagian bawah (b) disebut Penyebut (menunjukkan total seluruh potongan).'
        ],
        example: {
          soal: 'Rara memotong martabak menjadi 8 bagian. Ia memakan 3 bagian. Tuliskan bentuk pecahannya!',
          penyelesaian: 'Pembilang = 3 (yang dimakan), Penyebut = 8 (total potongan). Pecahan = 3/8 🍰'
        },
        rakaHint: 'Penyebut di bagian bawah selalu menjadi penunjuk seberapa kecil ukuran setiap potongan kue! 🍰',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '➕',
        title: 'Penyebut yang Sama',
        subtitle: 'Penjumlahan dasar pecahan',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Menjumlahkan pecahan sangat mudah jika penyebutnya sudah bernilai sama. Kita hanya perlu menjumlahkan angka pembilangnya saja, sedangkan penyebutnya dibiarkan tetap sama.',
        keyPoints: [
          'Rumus: a/c + b/c = (a + b)/c.',
          'Jangan sekali-kali menjumlahkan angka penyebut (bawah)!',
          'Sederhanakan hasil pecahan jika pembilang dan penyebut bisa dibagi angka yang sama.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 2/7 + 3/7!',
          penyelesaian: 'Penyebut sudah sama (7). Jumlahkan pembilang: 2 + 3 = 5. Hasil = 5/7 ➕'
        },
        rakaHint: 'Penyebut tetap kompak dan tidak berubah nilai saat penjumlahan terjadi! 🤝',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🔑',
        title: 'Konsep KPK untuk Pecahan',
        subtitle: 'Menyamakan penyebut berbeda',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Bagaimana jika kita menjumlahkan 1/2 martabak dengan 1/3 martabak? Kita tidak bisa langsung menjumlahkannya karena ukuran potongannya berbeda. Kita harus menyamakan penyebutnya menggunakan KPK dari penyebut tersebut.',
        keyPoints: [
          'Pecahan dengan penyebut berbeda tidak boleh langsung dijumlahkan/dikurangi.',
          'Cari KPK dari penyebut pecahan terlebih dahulu untuk menjadi penyebut baru.',
          'Contoh: KPK dari 2 dan 3 adalah 6. Maka penyebut barunya adalah 6.'
        ],
        example: {
          soal: 'Tentukan penyebut baru untuk penjumlahan 3/4 + 1/6!',
          penyelesaian: 'Cari KPK dari penyebut 4 dan 6. Kelipatan 4: 4, 8, 12... Kelipatan 6: 6, 12... KPK = 12. Penyebut baru = 12 🔑'
        },
        rakaHint: 'Inilah rahasianya! Ilmu KPK dari Bab 2 sangat terpakai untuk menyelesaikan soal pecahan! 🧠',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '➕',
        title: 'Penyebut yang Berbeda',
        subtitle: 'Penjumlahan pecahan lanjutan',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Setelah menemukan penyebut baru menggunakan KPK, kita harus menyesuaikan pembilangnya. Caranya: Bagi penyebut baru dengan penyebut lama, lalu kalikan dengan pembilang lama.',
        keyPoints: [
          'Ubah pecahan lama menjadi pecahan senilai dengan penyebut baru.',
          'Pembilang baru = (Penyebut baru ÷ Penyebut lama) × Pembilang lama.',
          'Jumlahkan kedua pembilang baru tersebut.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 1/2 + 1/3!',
          penyelesaian: 'KPK dari 2 dan 3 adalah 6.\n1/2 menjadi: (6÷2)×1 / 6 = 3/6.\n1/3 menjadi: (6÷3)×1 / 6 = 2/6.\nHasil = 3/6 + 2/6 = 5/6 ➕'
        },
        rakaHint: 'Ingat urutannya: "Bagi ke bawah, lalu kali ke atas" untuk mendapatkan pembilang baru! 🔄',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '➖',
        title: 'Pengurangan Pecahan',
        subtitle: 'Mengurangi pecahan beda penyebut',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Pengurangan pecahan beda penyebut memiliki langkah yang persis sama dengan penjumlahan. Kita mencari KPK penyebut, menyesuaikan pembilang, lalu melakukan pengurangan pada pembilangnya.',
        keyPoints: [
          'Samakan penyebut menggunakan KPK.',
          'Sesuaikan nilai pembilang masing-masing pecahan.',
          'Kurangkan pembilang pertama dengan pembilang kedua (penyebut tetap).'
        ],
        example: {
          soal: 'Hitunglah hasil dari 3/4 - 1/2!',
          penyelesaian: 'KPK dari 4 dan 2 adalah 4.\n3/4 tetap 3/4.\n1/2 menjadi: (4÷2)×1 / 4 = 2/4.\nHasil Pengurangan = 3/4 - 2/4 = 1/4 ➖'
        },
        rakaHint: 'Sama seperti penjumlahan, penyebut bagian bawah tidak dikurangkan ya! Tetap biarkan sama! ➖',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '📦',
        title: 'Mengenal Pecahan Campuran',
        subtitle: 'Gabungan angka bulat dan pecahan',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Pecahan Campuran adalah pecahan yang terdiri dari satu bagian bilangan bulat dan satu bagian pecahan biasa. Ini terjadi ketika nilai pembilang lebih besar dari penyebutnya (pecahan tidak murni).',
        keyPoints: [
          'Ditulis dalam bentuk: A b/c.',
          'Contoh: 1 1/2 (dibaca "satu satu per dua"). artinya ada 1 barang utuh dan setengah bagian lagi.',
          'Pecahan biasa 3/2 sama nilainya dengan pecahan campuran 1 1/2.'
        ],
        example: {
          soal: 'Gambarkan secara bayangan apa maksud dari pecahan campuran 2 1/4 loyang martabak!',
          penyelesaian: 'Artinya ada 2 loyang martabak utuh dan ditambah 1 potong martabak lagi dari martabak yang dipotong 4 🍕'
        },
        rakaHint: 'Pecahan campuran sangat sering kita temui saat mengukur berat belanjaan di pasar (contoh: 2 1/2 kg terigu)! ⚖️',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🔄',
        title: 'Mengubah Bentuk Pecahan',
        subtitle: 'Biasa ke campuran & sebaliknya',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Untuk memudahkan perhitungan operasi matematika pecahan campuran, kita harus mahir merubah pecahan campuran menjadi pecahan biasa, dan sebaliknya.',
        keyPoints: [
          'Campuran ke Biasa: (Bilangan bulat × Penyebut) + Pembilang. Penyebut tetap.',
          'Biasa ke Campuran: Bagi pembilang dengan penyebut. Sisa pembagian menjadi pembilang baru.',
          'Contoh: 7/3 = 7 ÷ 3 = 2 sisa 1. Ditulis: 2 1/3.'
        ],
        example: {
          soal: 'Ubah pecahan campuran 3 2/5 menjadi pecahan biasa!',
          penyelesaian: 'Pembilang = (3 × 5) + 2 = 15 + 2 = 17. Jadi pecahan biasa = 17/5 🔄'
        },
        rakaHint: 'Gunakan trik melingkar: "Kali ke bawah, lalu tambah ke atas" untuk merubah pecahan campuran ke biasa! 🔄',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🍰',
        title: 'Hitung Pecahan Campuran',
        subtitle: 'Menjumlahkan bilangan campuran',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Menjumlahkan atau mengurangkan pecahan campuran paling aman dilakukan dengan merubah pecahan campuran tersebut menjadi pecahan biasa terlebih dahulu, lalu selesaikan seperti biasa.',
        keyPoints: [
          'Ubah semua pecahan campuran menjadi pecahan biasa.',
          'Samakan penyebutnya menggunakan KPK jika berbeda.',
          'Hitung hasil pembilang, lalu ubah kembali hasilnya ke pecahan campuran jika pembilang > penyebut.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 1 1/2 + 2 1/4!',
          penyelesaian: 'Ubah ke biasa: 1 1/2 = 3/2, dan 2 1/4 = 9/4.\nSamakan penyebut ke 4: 3/2 = 6/4.\nHasil = 6/4 + 9/4 = 15/4. Ubah ke campuran: 15 ÷ 4 = 3 sisa 3 -> 3 3/4 🍰'
        },
        rakaHint: 'Kamu juga bisa menjumlahkan bilangan bulatnya dulu (1+2=3) baru menjumlahkan pecahannya (1/2+1/4 = 3/4). Hasilnya sama: 3 3/4! 💡',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '🌾',
        title: 'Soal Cerita Pecahan',
        subtitle: 'Mengukur berat hasil panen',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita bantu Sena menghitung berat buah jeruk dan mangga belanjaan Ibu di pasar menggunakan penjumlahan pecahan campuran.',
        keyPoints: [
          'Tuliskan berat masing-masing buah dalam pecahan campuran.',
          'Lakukan operasi penjumlahan dengan menyamakan penyebut.',
          'Tuliskan kesimpulan berat dalam satuan kg.'
        ],
        example: {
          soal: 'Ibu membeli 1 1/2 kg jeruk dan 2 1/4 kg mangga. Berapa kg berat total buah yang dibeli Ibu?',
          penyelesaian: 'Total berat = 1 1/2 + 2 1/4 = 3/2 + 9/4 = 6/4 + 9/4 = 15/4 = 3 3/4 kg buah 🍊'
        },
        rakaHint: 'Sangat praktis! Matematika pecahan membantu kita menjadi pembeli cerdas di pasar tradisional! 🛍️',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Pertemuan 1',
        subtitle: 'Penjumlahan & Pengurangan selesai!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Selamat! Kamu telah menuntaskan Pertemuan 1 Bab 3. Sekarang kamu sudah paham cara menjumlahkan dan mengurangkan pecahan biasa maupun campuran dengan penyebut berbeda.',
        keyPoints: [
          'Pecahan beda penyebut diselesaikan dengan menyamakan penyebut lewat KPK.',
          'Pecahan campuran diubah ke pecahan biasa dengan cara: (bulat × bawah) + atas.',
          'Hanya pembilang yang dihitung, penyebut tetap konstan.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Hitunglah hasil dari 3/5 - 1/10!',
          penyelesaian: 'KPK = 10. 3/5 = 6/10. Hasil = 6/10 - 1/10 = 5/10 = 1/2 🏆'
        },
        rakaHint: 'Kerja kerasmu luar biasa! Istirahat sejenak, lalu mari kita lanjut ke materi Perkalian Pecahan! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '✖️',
        title: 'Perkalian Pecahan',
        subtitle: 'Lebih mudah dari penjumlahan!',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Mengalikan pecahan jauh lebih mudah daripada penjumlahan! Mengapa? Karena kita TIDAK PERLU menyamakan penyebutnya menggunakan KPK. Kita bisa langsung mengalikan angka-angkanya secara searah.',
        keyPoints: [
          'Kalikan pembilang dengan pembilang (atas × atas).',
          'Kalikan penyebut dengan penyebut (bawah × bawah).',
          'Rumus dasar: a/b × c/d = (a × c) / (b × d).'
        ],
        example: {
          soal: 'Hitunglah hasil dari 1/2 × 3/4!',
          penyelesaian: 'Atas × Atas: 1 × 3 = 3. Bawah × Bawah: 2 × 4 = 8. Hasil = 3/8 ✖️'
        },
        rakaHint: 'Langsung saja kalikan lurus! Tidak perlu pusing mencari KPK penyebut lagi! 😉',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '📜',
        title: 'Atas Kali Atas, Bawah Kali Bawah',
        subtitle: 'Langkah perkalian searah',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Mari kita latih rumus dasar perkalian pecahan ini dengan bilangan yang lebih besar. Jangan lupa untuk selalu menyederhanakan hasil pecahan akhir ke bentuk pecahan paling kecil.',
        keyPoints: [
          'Tuliskan perkalian secara horizontal sejajar.',
          'Hitung hasil pembilang dan penyebut baru.',
          'Bagi pembilang dan penyebut dengan FPB-nya untuk menyederhanakan.'
        ],
        example: {
          soal: 'Berapakah hasil perkalian dari 2/3 × 4/5?',
          penyelesaian: 'Atas: 2 × 4 = 8. Bawah: 3 × 5 = 15. Hasil = 8/15 (bentuk paling sederhana) 📜'
        },
        rakaHint: 'Bila hasil perkalian sudah tidak bisa dibagi dengan angka yang sama, itu tandanya sudah paling sederhana! 🛑',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '✂️',
        title: 'Metode Coret (Penyederhanaan)',
        subtitle: 'Trik cepat perkalian pecahan',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mengalikan angka besar bisa melelahkan. Kita bisa menyederhanakan pecahan SEBELUM dikalikan dengan cara membagi silang angka pembilang di atas dengan angka penyebut di bawah yang bisa dibagi angka sama.',
        keyPoints: [
          'Cari pasangan angka silang (atas-kiri dengan bawah-kanan, atau sebaliknya).',
          'Bagi kedua angka tersebut dengan pembagi yang sama, coret angka lama.',
          'Kalikan angka baru sisa pembagian tersebut.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 3/5 × 5/6 dengan metode coret!',
          penyelesaian: 'Angka 5 atas dan 5 bawah dicoret (sama-sama dibagi 5 menjadi 1).\nAngka 3 atas dan 6 bawah dicoret (dibagi 3 menjadi 1 dan 2).\nHasil = 1/1 × 1/2 = 1/2 ✂️'
        },
        rakaHint: 'Metode coret membuat angka perkalianmu menjadi sangat kecil dan mudah dihitung di luar kepala! ⚡',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '🔢',
        title: 'Pecahan dengan Bilangan Bulat',
        subtitle: 'Mengalikan angka biasa',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Bagaimana jika kita mengalikan pecahan dengan bilangan bulat biasa (seperti 4 × 1/2)? Caranya adalah mengalikan bilangan bulat tersebut HANYA dengan angka pembilangnya saja.',
        keyPoints: [
          'Tulis bilangan bulat sebagai pecahan dengan penyebut 1. Contoh: 4 = 4/1.',
          'Kalikan pembilang (bilangan bulat × pembilang pecahan).',
          'Penyebut pecahan dibiarkan tetap.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 5 × 2/3!',
          penyelesaian: 'Kalikan bulat dengan atas: 5 × 2 = 10. Penyebut tetap 3. Hasil = 10/3 = 3 1/3 🔢'
        },
        rakaHint: 'Bayangkan kamu punya 5 wadah, masing-masing berisi 2/3 bagian kue. Total kuemu adalah 10/3 bagian! 🍰',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🔄',
        title: 'Perkalian Pecahan Campuran',
        subtitle: 'Mengubah bentuk sebelum mengali',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Sama seperti penjumlahan, pecahan campuran tidak boleh langsung dikalikan. Kita wajib mengubah pecahan campuran tersebut menjadi pecahan biasa terlebih dahulu sebelum dikalikan.',
        keyPoints: [
          'Ubah pecahan campuran menjadi pecahan biasa.',
          'Lakukan perkalian atas × atas dan bawah × bawah.',
          'Sederhanakan hasil perkalian akhir.'
        ],
        example: {
          soal: 'Hitunglah hasil perkalian 1 1/2 × 2/3!',
          penyelesaian: 'Ubah 1 1/2 menjadi 3/2.\nHitung perkalian: 3/2 × 2/3 = (3×2)/(2×3) = 6/6 = 1 bulat 🔄'
        },
        rakaHint: 'Jangan sekali-kali mengalikan bilangan bulat dengan bilangan bulat, lalu pecahan dengan pecahan secara terpisah! Itu salah besar! ❌',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '🌾',
        title: 'Perkalian Campuran Kompleks',
        subtitle: 'Perkalian dua pecahan campuran',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Mengalikan dua pecahan campuran secara bersamaan membutuhkan ketelitian ekstra saat merubah pecahan biasa bersusun.',
        keyPoints: [
          'Ubah kedua pecahan campuran menjadi pecahan biasa.',
          'Gunakan metode coret jika ada angka yang bisa disederhanakan silang.',
          'Ubah kembali hasil pecahan biasa ke pecahan campuran jika pembilang lebih besar.'
        ],
        example: {
          soal: 'Hitunglah hasil perkalian dari 1 1/3 × 2 1/2!',
          penyelesaian: 'Ubah ke biasa: 1 1/3 = 4/3, dan 2 1/2 = 5/2.\nKalikan: 4/3 × 5/2. Coret 4 dan 2 (dibagi 2 menjadi 2 dan 1).\nHasil = 2/3 × 5/1 = 10/3 = 3 1/3 ✅'
        },
        rakaHint: 'Metode coret sangat menolong agar hasil perkalian tidak bernilai ratusan yang sulit dibagi! 🌳',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🍳',
        title: 'Soal Cerita: Resep Makanan',
        subtitle: 'Aplikasi perkalian pecahan 1',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Perkalian pecahan sangat berguna ketika kita ingin membuat masakan dalam porsi setengah atau ganda dari takaran resep aslinya.',
        keyPoints: [
          'Tuliskan takaran bahan pada resep awal.',
          'Kalikan takaran bahan dengan pecahan porsi yang diinginkan.',
          'Contoh: membuat setengah resep dari bahan 3/4 cangkir gula.'
        ],
        example: {
          soal: 'Sebuah resep kue membutuhkan 3/4 cangkir gula. Jika Ibu ingin membuat 1/2 resep saja, berapa cangkir gula yang dibutuhkan?',
          penyelesaian: 'Gula yang dibutuhkan = 1/2 × 3/4 = (1×3) / (2×4) = 3/8 cangkir gula 🍳'
        },
        rakaHint: 'Memotong resep menjadi lebih kecil adalah aplikasi nyata perkalian pecahan di dapur rumah! 🍳',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '💵',
        title: 'Soal Cerita: Bagian dari Total',
        subtitle: 'Aplikasi perkalian pecahan 2',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Kita sering menghitung sebagian dari total jumlah barang atau uang. Kata "dari" dalam soal matematika seringkali diartikan sebagai operasi perkalian.',
        keyPoints: [
          'Kata kunci: "pecahan ... dari total ...". Contoh: 2/5 dari Rp60.000.',
          'Kalikan pecahan dengan nilai total tersebut.',
          'Hasil akhir berupa angka satuan bulat bukan pecahan.'
        ],
        example: {
          soal: 'Rara memiliki uang Rp60.000. Sebanyak 2/5 dari uangnya ditabung di celengan. Berapa rupiah uang yang ditabung Rara?',
          penyelesaian: 'Uang ditabung = 2/5 × 60.000 = (2 × 60.000) ÷ 5 = 120.000 ÷ 5 = Rp24.000 💵'
        },
        rakaHint: 'Bagi dulu total uang dengan penyebut (60.000 ÷ 5 = 12.000) lalu kalikan dengan pembilang (12.000 × 2 = 24.000). Cara ini lebih cepat! ⚡',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '📝',
        title: 'Latihan Soal Perkalian',
        subtitle: 'Mari asah keahlianmu',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Mari kita selesaikan soal cerita perkalian pecahan gabungan untuk memastikan kamu siap menghadapi petualangan di Raja Ampat.',
        keyPoints: [
          'Identifikasi apakah soal menuntut operasi perkalian.',
          'Tulis kalimat matematikanya.',
          'Hitung dengan teliti menggunakan cakar coret.'
        ],
        example: {
          soal: 'Sebuah tangki air berisi 4/5 bagian. Jika 1/4 dari air tersebut digunakan untuk menyiram tanaman, berapa bagian air yang terpakai dari tangki?',
          penyelesaian: 'Air terpakai = 1/4 × 4/5. Coret angka 4 atas dan bawah.\nHasil = 1/1 × 1/5 = 1/5 bagian tangki air ✅'
        },
        rakaHint: 'Pastikan membaca soal dengan jeli agar tidak tertukar antara air yang terpakai dengan air yang tersisa! 🕵️',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Rangkuman Pertemuan 2',
        subtitle: 'Perkalian pecahan telah selesai!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Selamat! Kamu telah menuntaskan Pertemuan 2 Bab 3. Perkalian pecahan kini sudah kamu kuasai dengan baik. Kamu siap menghadapi tantangan terakhir, yaitu Pembagian Pecahan.',
        keyPoints: [
          'Perkalian pecahan dilakukan secara langsung: pembilang × pembilang dan penyebut × penyebut.',
          'Metode coret membantu menyederhanakan angka silang sebelum dikalikan.',
          'Pecahan campuran harus diubah menjadi pecahan biasa sebelum dihitung.'
        ],
        example: {
          soal: '🎯 Kuis Mini: Hitunglah hasil dari 3/7 × 14/9!',
          penyelesaian: 'Coret 14 & 7 (jadi 2 & 1). Coret 3 & 9 (jadi 1 & 3). Hasil = 1/1 × 2/3 = 2/3 🏆'
        },
        rakaHint: 'Kerja kerasmu sangat membanggakan! Bersiaplah untuk pertemuan terakhir kita! 🚀',
        svgType: 'summary'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '➗',
        title: 'Mengenal Pembagian Pecahan',
        subtitle: 'Pembagian sebagai perkalian terbalik',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Membagi pecahan terdengar menakutkan, namun sebenarnya sangat mudah! Trik rahasianya adalah: kita mengubah operasi pembagian menjadi perkalian dengan membalik posisi pecahan pembagi.',
        keyPoints: [
          'Pecahan pertama dibiarkan tetap.',
          'Ubah tanda bagi (÷) menjadi tanda kali (×).',
          'Balik posisi pecahan kedua (pembilang jadi penyebut, penyebut jadi pembilang).'
        ],
        example: {
          soal: 'Berapakah kebalikan dari pecahan 3/4 dan 5?',
          penyelesaian: 'Kebalikan dari 3/4 adalah 4/3. Kebalikan dari 5 (atau 5/1) adalah 1/5 ➗'
        },
        rakaHint: 'Membagi pecahan itu seperti menunggangi papan seluncur yang dibalik arahnya! Seru sekali! 🏄',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '🔁',
        title: 'Balik Lalu Kalikan!',
        subtitle: 'Rumus dasar pembagian pecahan',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Mari kita terapkan trik membalik pecahan pembagi ke dalam rumus matematika resmi pembagian pecahan.',
        keyPoints: [
          'Rumus: a/b ÷ c/d = a/b × d/c = (a × d) / (b × c).',
          'Hanya pecahan kedua (pembagi) yang posisinya dibalik.',
          'Setelah diubah menjadi perkalian, selesaikan seperti biasa.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 1/2 ÷ 3/4!',
          penyelesaian: 'Ubah bagi jadi kali, balik 3/4 menjadi 4/3.\n1/2 ÷ 3/4 = 1/2 × 4/3 = 4/6. Sederhanakan menjadi 2/3 🔁'
        },
        rakaHint: 'Ingat baik-baik! Jangan membalik pecahan pertama ya, karena itu akan merusak hasil perhitungan! 🛑',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📜',
        title: 'Pembagian Pecahan Biasa',
        subtitle: 'Latihan bertahap pecahan biasa',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mari kita latih pembagian pecahan biasa dengan penyebut berbeda. Ingat untuk selalu menyederhanakan hasil akhir dan gunakan metode coret jika memungkinkan.',
        keyPoints: [
          'Ubah format soal menjadi perkalian terbalik.',
          'Lakukan coret silang jika ada angka berkelipatan sama.',
          'Hitung hasil akhir pembilang dan penyebut.'
        ],
        example: {
          soal: 'Tentukan hasil dari 3/5 ÷ 2/3!',
          penyelesaian: 'Ubah menjadi: 3/5 × 3/2.\nHitung perkalian lurus: (3×3) / (5×2) = 9/10 📜'
        },
        rakaHint: 'Bila tidak ada angka silang yang bisa dicoret, langsung saja kalikan pembilang dan penyebutnya! 📜',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '🔢',
        title: 'Membagi dengan Bilangan Bulat',
        subtitle: 'Membagi utang atau porsi makanan',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Ketika membagi pecahan dengan bilangan bulat, kita harus merubah bilangan bulat tersebut menjadi pecahan bersudut /1 terlebih dahulu agar posisinya bisa dibalik.',
        keyPoints: [
          'Tulis bilangan bulat sebagai pecahan per 1. Contoh: 3 = 3/1.',
          'Balik pecahan pembagi menjadi 1/3.',
          'Kalikan pecahan pertama dengan pecahan terbalik tersebut.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 2/3 ÷ 4!',
          penyelesaian: 'Tulis 4 sebagai 4/1. Balik menjadi 1/4.\nHitung: 2/3 × 1/4 = 2/12. Sederhanakan menjadi 1/6 🔢'
        },
        rakaHint: 'Bayangkan 2/3 loyang pizza dibagi rata untuk 4 anak. Setiap anak akan mendapatkan 1/6 bagian pizza! 🍕',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🔄',
        title: 'Pembagian Pecahan Campuran',
        subtitle: 'Mengubah bentuk mutlak',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Sama seperti perkalian, pecahan campuran harus diubah menjadi pecahan biasa sebelum melakukan trik balik-dan-kali pada pembagian pecahan.',
        keyPoints: [
          'Ubah seluruh pecahan campuran menjadi pecahan biasa.',
          'Ubah tanda bagi menjadi kali dan balik pecahan pembagi kedua.',
          'Hitung hasil perkalian akhir dengan rapi.'
        ],
        example: {
          soal: 'Hitunglah hasil dari 1 1/2 ÷ 3/4!',
          penyelesaian: 'Ubah 1 1/2 menjadi 3/2.\nUbah bagi jadi kali, balik 3/4 menjadi 4/3.\nHitung: 3/2 × 4/3. Coret 3 atas-bawah. Coret 4 & 2 (jadi 2 & 1).\nHasil = 2/1 = 2 berat 🔄'
        },
        rakaHint: 'Sangat rapi kan hasilnya! Mengubah bentuk di awal menghindarkan kita dari salah rumus! 🔄',
        svgType: 'subtraction'
      },
      {
        page: 6,
        emoji: '✂️',
        title: 'Soal Cerita: Memotong Tali',
        subtitle: 'Aplikasi pembagian pecahan 1',
        color: '#00BCD4',
        bgColor: '#ecfeff',
        content: 'Pembagian pecahan sering muncul saat kita memotong tali pengaman pendakian di Jayawijaya menjadi potongan-potongan pendek yang sama panjang.',
        keyPoints: [
          'Total panjang tali = bilangan yang dibagi (di depan).',
          'Panjang satu potongan = bilangan pembagi (di belakang).',
          'Hasil pembagian menunjukkan total jumlah potongan tali.'
        ],
        example: {
          soal: 'Sebuah tali sepanjang 4 meter dipotong menjadi beberapa bagian yang masing-masing panjangnya 1/2 meter. Berapa banyak potongan tali yang diperoleh?',
          penyelesaian: 'Banyak potongan = 4 ÷ 1/2 = 4 × 2/1 = 8 potongan tali ✂️'
        },
        rakaHint: 'Logikanya sederhana: setiap 1 meter menghasilkan 2 potongan setengah meter. Maka 4 meter menghasilkan 4 × 2 = 8 potongan! 💡',
        svgType: 'multiplication'
      },
      {
        page: 7,
        emoji: '🥛',
        title: 'Soal Cerita: Membagi Susu',
        subtitle: 'Aplikasi pembagian pecahan 2',
        color: '#FF5722',
        bgColor: '#fff5f2',
        content: 'Membagikan cairan dari wadah besar ke dalam gelas-gelas kecil berukuran pecahan adalah contoh nyata pembagian pecahan di dapur.',
        keyPoints: [
          'Volume wadah besar ÷ Volume gelas kecil.',
          'Ubah bilangan bulat wadah besar menjadi pecahan per 1.',
          'Hasil bagi adalah jumlah gelas yang berhasil diisi penuh.'
        ],
        example: {
          soal: 'Rara membagi 3 liter susu ke dalam botol-botol kecil berukuran 3/4 liter. Berapa banyak botol yang dibutuhkan?',
          penyelesaian: 'Banyak botol = 3 ÷ 3/4 = 3/1 × 4/3. Coret angka 3.\nHasil = 4 botol susu 🥛'
        },
        rakaHint: 'Dengan FPB dan pembagian pecahan, Rara bisa mengemas susu jualan dengan sangat presisi! 🥛',
        svgType: 'division'
      },
      {
        page: 8,
        emoji: '🚜',
        title: 'Soal Cerita: Lahan Pertanian',
        subtitle: 'Aplikasi pembagian pecahan 3',
        color: '#3F51B5',
        bgColor: '#eef2ff',
        content: 'Membagi lahan pertanian menjadi beberapa bagian untuk ditanami berbagai jenis bibit tanaman memerlukan perhitungan pembagian pecahan agar pembagian tanahnya adil.',
        keyPoints: [
          'Luas total lahan ÷ Jumlah bagian tanaman.',
          'Ingat untuk menyederhanakan pecahan ke bentuk terkecil.',
          'Tuliskan satuan luas lahan di akhir jawaban.'
        ],
        example: {
          soal: 'Luas pekarangan rumah Sena adalah 2/3 hektar. Pekarangan tersebut dibagi menjadi 4 bagian sama besar untuk kebun sayur. Berapa hektar luas setiap bagian kebun?',
          penyelesaian: 'Luas bagian = 2/3 ÷ 4 = 2/3 × 1/4 = 2/12 = 1/6 hektar 🚜'
        },
        rakaHint: 'Setiap kebun sayur akan memiliki luas tanah 1/6 hektar yang seimbang! 🚜',
        svgType: 'two_step'
      },
      {
        page: 9,
        emoji: '🔄',
        title: 'Operasi Campuran Pecahan',
        subtitle: 'Menggabungkan kali dan bagi',
        color: '#795548',
        bgColor: '#fdf8f5',
        content: 'Ketika ada operasi perkalian dan pembagian pecahan sekaligus, kerjakan secara berurutan dari kiri ke kanan. Ubah pembagian menjadi perkalian terbalik terlebih dahulu.',
        keyPoints: [
          'Ubah semua pecahan campuran menjadi pecahan biasa.',
          'Ubah semua tanda bagi (÷) menjadi kali (×) dan balik pecahan pembaginya.',
          'Kalikan seluruh pembilang dan penyebut sekaligus, lalu sederhanakan.'
        ],
        example: {
          soal: 'Hitunglah hasil dari: 2/3 × 3/4 ÷ 1/2!',
          penyelesaian: 'Ubah bagi jadi kali: 2/3 × 3/4 × 2/1.\nHitung perkalian sekaligus: (2 × 3 × 2) / (3 × 4 × 1) = 12/12 = 1 bulat ✅'
        },
        rakaHint: 'Metode mencoret silang sekaligus pada tiga pecahan perkalian sangat menghemat tenaga dan waktu mencakar! ⚡',
        svgType: 'word_problem'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Kelulusan Petualang Pecahan',
        subtitle: 'Kamu telah menyelesaikan seluruh halaman!',
        color: '#F44336',
        bgColor: '#fff5f5',
        content: 'Selamat kawan hebat! Kamu telah menyelesaikan total 30 halaman materi Operasi Hitung Pecahan. Sekarang kamu adalah Master Pecahan sejati yang siap membantu Sena & Rara menyelesaikan misi akhir!',
        keyPoints: [
          'Pembagian pecahan diselesaikan dengan mengubah bagi jadi kali dan membalik pecahan pembagi.',
          'Operasi pecahan campuran diselesaikan dengan merubah ke pecahan biasa terlebih dahulu.',
          'Kamu telah menyelesaikan seluruh 90 halaman materi matematika kelas 5!'
        ],
        example: {
          soal: '🎯 Tantangan Terakhir: Hitunglah hasil dari 3/4 ÷ 6!',
          penyelesaian: '3/4 ÷ 6/1 = 3/4 × 1/6 = 3/24 = 1/8 🏆'
        },
        rakaHint: 'Selamat! Kamu berhak mendapatkan gelar Petualang Matematika Kelas 5 Terbaik! Ayo tunjukkan kehebatanmu di game! 🚀',
        svgType: 'summary'
      }
    ]
  }
};
