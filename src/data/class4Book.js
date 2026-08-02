/**
 * class4Book.js
 * Buku Kurikulum Matematika Kelas IV
 * Terbagi menjadi 3 Lingkup Materi (Bab), masing-masing terdiri dari 3 Pertemuan (per pertemuan 10 Halaman).
 */

export const CLASS_4_BOOKS = {
  "c4-1": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '🪙',
        title: 'Membaca Bilangan s.d. 10.000',
        subtitle: 'Mengenal Angka Ribuan',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Selamat datang Calon Detektif! Hari ini kita akan belajar membaca bilangan sampai 10.000. Memahami angka ribuan sangat penting untuk menghitung tumpukan barang bukti atau jumlah karung padi di lumbung desa.',
        keyPoints: [
          'Bilangan ribuan terdiri dari 4 digit angka.',
          'Digit paling depan mewakili nilai ribuan.',
          'Gunakan tanda titik (.) untuk memisahkan ribuan.'
        ],
        example: {
          soal: 'Bagaimana cara membaca bilangan 6.000?',
          penyelesaian: 'Dibaca: Enam ribu.'
        },
        rakaHint: 'Ingat! Hitung tiga angka dari belakang sebelum memberikan tanda titik! 🕵️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '📦',
        title: 'Nilai Tempat: Satuan',
        subtitle: 'Digit Paling Belakang',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Setiap digit pada angka memiliki nilai tempat. Tempat yang paling belakang dan bernilai paling kecil disebut Satuan. Nilainya adalah angka itu sendiri dikali 1.',
        keyPoints: [
          'Satuan selalu berada di posisi paling kanan.',
          'Nilainya berkisar dari angka 0 sampai 9.',
          'Pada angka 4.527, angka 7 adalah satuan.'
        ],
        example: {
          soal: 'Berapakah nilai satuan dari angka 8.135?',
          penyelesaian: 'Nilai satuannya adalah 5 (5 × 1).'
        },
        rakaHint: 'Nilai satuan adalah dasar dari seluruh nilai tempat bilangan! 📦',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📦',
        title: 'Nilai Tempat: Puluhan',
        subtitle: 'Digit Kedua dari Belakang',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Nilai tempat kedua dari belakang disebut Puluhan. Setiap satu angka di tempat ini memiliki nilai sepuluh kali lipat dari angka tersebut.',
        keyPoints: [
          'Puluhan berada di sebelah kiri satuan.',
          'Pada angka 4.527, angka 2 berada di tempat puluhan.',
          'Nilainya adalah angka tersebut dikali 10.'
        ],
        example: {
          soal: 'Berapakah nilai puluhan dari angka 9.243?',
          penyelesaian: 'Angka 4 di tempat puluhan bernilai 40 (4 × 10).'
        },
        rakaHint: 'Ingat, sepuluh satuan bergabung menjadi satu puluhan! 📦',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📦',
        title: 'Nilai Tempat: Ratusan',
        subtitle: 'Digit Ketiga dari Belakang',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Nilai tempat ketiga dari belakang disebut Ratusan. Setiap angka di posisi ratusan memiliki nilai seratus kali lipat dari digit angka tersebut.',
        keyPoints: [
          'Ratusan berada di sebelah kiri puluhan.',
          'Pada angka 4.527, angka 5 berada di tempat ratusan.',
          'Nilainya adalah angka tersebut dikali 100.'
        ],
        example: {
          soal: 'Berapakah nilai ratusan dari angka 7.581?',
          penyelesaian: 'Angka 5 di tempat ratusan bernilai 500 (5 × 100).'
        },
        rakaHint: 'Sepuluh puluhan bergabung menjadi satu ratusan! 📦',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📦',
        title: 'Nilai Tempat: Ribuan',
        subtitle: 'Digit Keempat dari Belakang',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Nilai tempat keempat dari belakang disebut Ribuan. Posisi inilah yang menandakan bilangan tersebut merupakan bilangan ribuan.',
        keyPoints: [
          'Ribuan berada di sebelah kiri ratusan.',
          'Pada angka 4.527, angka 4 berada di tempat ribuan.',
          'Nilainya adalah angka tersebut dikali 1.000.'
        ],
        example: {
          soal: 'Tentukan nilai ribuan dari angka 3.924!',
          penyelesaian: 'Angka 3 di tempat ribuan bernilai 3.000 (3 × 1.000).'
        },
        rakaHint: 'Sepuluh ratusan akan membentuk satu ribuan utuh! 📦',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '🔍',
        title: 'Nilai Angka Berdasarkan Tempat',
        subtitle: 'Membedah Nilai Asli Digit',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Nilai angka adalah hasil kali digit dengan nilai tempatnya. Detektif harus teliti membedakan digit angka dengan nilai aslinya.',
        keyPoints: [
          'Pada 2.500, digit ratusannya adalah 5.',
          'Nilai angka ratusan tersebut adalah 500.',
          'Nilai angka ribuan dari 7.821 adalah 7.000.'
        ],
        example: {
          soal: 'Pada angka 8.520, berapakah nilai angka dari digit 8?',
          penyelesaian: 'Digit 8 berada di tempat ribuan, sehingga nilai angkanya adalah 8.000.'
        },
        rakaHint: 'Jangan terkecoh antara lambang digit (8) dengan nilai angkanya (8.000)! 🔍',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '📍',
        title: 'Tanda Titik Pemisah Ribuan',
        subtitle: 'Aturan Menulis Bilangan Besar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Untuk mempermudah membaca bilangan besar, kita menyisipkan tanda titik (.) sebagai pemisah ribuan. Tanda ini diletakkan setiap tiga digit dihitung dari kanan.',
        keyPoints: [
          'Hitung 3 angka dari kanan (satuan, puluhan, ratusan).',
          'Letakkan tanda titik di depannya.',
          'Contoh: angka 4500 ditulis menjadi 4.500.'
        ],
        example: {
          soal: 'Tuliskan angka 8250 menggunakan pemisah ribuan yang benar!',
          penyelesaian: 'Ditulis menjadi: 8.250.'
        },
        rakaHint: 'Ingat! Hitung dari kanan ke kiri sebelum menyisipkan titik! 📍',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🗣️',
        title: 'Membaca Ribuan Genap',
        subtitle: 'Membaca Tanpa Satuan Lain',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Membaca bilangan ribuan yang angka ratusan, puluhan, dan satuannya adalah 0 sangatlah mudah. Cukup sebutkan angka depan diikuti kata "ribu".',
        keyPoints: [
          'Angka 3.000 dibaca: tiga ribu.',
          'Angka 9.000 dibaca: sembilan ribu.',
          'Angka 5.000 dibaca: lima ribu.'
        ],
        example: {
          soal: 'Bagaimana cara membaca nominal uang Rp4.000?',
          penyelesaian: 'Dibaca: Empat ribu rupiah.'
        },
        rakaHint: 'Sejauh ini sangat mudah, bukan? Mari kita lanjut ke angka yang bervariasi! 🗣️',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🗣️',
        title: 'Membaca Ribuan Bervariasi',
        subtitle: 'Mengeja Angka Kompleks',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Membaca bilangan yang digit belakangnya bukan nol membutuhkan ketelitian. Bacalah bagian depan titik sebagai ribuan, lalu baca bagian belakang titik.',
        keyPoints: [
          'Angka 3.520 dibaca: tiga ribu lima ratus dua puluh.',
          'Angka 8.005 dibaca: delapan ribu lima.',
          'Angka 2.012 dibaca: dua ribu dua belas.'
        ],
        example: {
          soal: 'Bagaimana cara membaca bilangan 7.408?',
          penyelesaian: 'Dibaca: Tujuh ribu empat ratus delapan.'
        },
        rakaHint: 'Nilai tempat yang berisi angka 0 tidak perlu disebutkan katanya (misal nol ratusan)! 🗣️',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '✍️',
        title: 'Menulis Lambang Bilangan',
        subtitle: 'Mengubah Kalimat Menjadi Angka',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Menulis lambang bilangan dari kalimat kata-kata harus disesuaikan dengan nilai tempatnya. Berikan angka 0 jika nilai tempat tertentu tidak disebutkan.',
        keyPoints: [
          'Kata "ribu" menandakan ada 4 digit angka.',
          '"Sembilan ribu lima puluh" ditulis 9.050 (bukan 9.50).',
          '"Dua ribu empat" ditulis 2.004 (ratusan dan puluhan diisi 0).'
        ],
        example: {
          soal: 'Tuliskan lambang bilangan dari "lima ribu dua ratus satu"!',
          penyelesaian: 'Ditulis menjadi: 5.201.'
        },
        rakaHint: 'Selalu pastikan jumlah digit setelah ditulis berjumlah tepat 4 digit! ✍️',
        svgType: 'variable'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '⚖️',
        title: 'Membandingkan Bilangan',
        subtitle: 'Menentukan Mana Yang Lebih Banyak',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Membandingkan bilangan ribuan dilakukan dengan cara melihat digit angka dari posisi nilai tempat tertinggi (kiri ke kanan). Mulai dari ribuan, ratusan, dst.',
        keyPoints: [
          'Bandingkan angka ribuan terlebih dahulu.',
          'Jika ribuan sama, bandingkan angka ratusan.',
          'Jika ratusan juga sama, bandingkan puluhan, lalu satuan.'
        ],
        example: {
          soal: 'Bandingkan bilangan 3.520 dengan 3.480!',
          penyelesaian: 'Ribuannya sama (3). Ratusannya berbeda (5 > 4). Jadi: 3.520 > 3.480.'
        },
        rakaHint: 'Selalu mulai membandingkan dari posisi paling kiri! ⚖️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '⚖️',
        title: 'Simbol Perbandingan',
        subtitle: 'Lambang Matematika Pembanding',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Dalam membandingkan bilangan, kita menggunakan simbol khusus untuk menunjukkan hubungan antara kedua bilangan tersebut.',
        keyPoints: [
          'Simbol > berarti "lebih besar dari".',
          'Simbol < berarti "lebih kecil dari".',
          'Simbol = berarti "sama dengan".'
        ],
        example: {
          soal: 'Berikan simbol yang tepat untuk: 4.800 ... 5.100!',
          penyelesaian: 'Karena 4.800 lebih kecil dari 5.100, simbolnya adalah < (4.800 < 5.100).'
        },
        rakaHint: 'Ingat! Simbol seperti mulut buaya yang selalu terbuka memakan angka yang lebih besar! 🐊',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📈',
        title: 'Mengurutkan Bilangan: Naik',
        subtitle: 'Dari yang Terkecil ke Terbesar',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mengurutkan bilangan dengan urutan naik artinya menyusun sekelompok bilangan dari nilai terkecil sampai ke nilai yang paling besar.',
        keyPoints: [
          'Bandingkan seluruh bilangan untuk mencari yang terkecil.',
          'Tulis bilangan dari yang terkecil secara berurutan.',
          'Sangat penting untuk mengorganisir tumpukan data kasus.'
        ],
        example: {
          soal: 'Urutkan bilangan berikut dari terkecil: 3.200, 1.500, 3.800!',
          penyelesaian: 'Bilangan terkecil adalah 1.500, diikuti 3.200, lalu 3.800. Urutan: 1.500, 3.200, 3.800.'
        },
        rakaHint: 'Cari bilangan yang ribuannya paling kecil untuk ditaruh di awal! 📈',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📉',
        title: 'Mengurutkan Bilangan: Turun',
        subtitle: 'Dari yang Terbesar ke Terkecil',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Mengurutkan bilangan dengan urutan turun artinya menyusun bilangan dari yang nilainya paling besar sampai ke nilai yang paling kecil.',
        keyPoints: [
          'Cari bilangan dengan nilai paling besar terlebih dahulu.',
          'Susun menurun ke arah bilangan yang lebih kecil.',
          'Gunakan pembandingan nilai tempat untuk mempermudah.'
        ],
        example: {
          soal: 'Urutkan bilangan berikut dari terbesar: 2.300, 4.100, 2.900!',
          penyelesaian: 'Bilangan terbesar adalah 4.100, diikuti 2.900, lalu 2.300. Urutan: 4.100, 2.900, 2.300.'
        },
        rakaHint: 'Urutan turun diawali oleh angka dengan nilai tertinggi! 📉',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🧩',
        title: 'Menemukan Pola Bilangan',
        subtitle: 'Membaca Sandi Rahasia',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Pola bilangan adalah barisan angka yang tersusun secara teratur berdasarkan aturan tertentu. Kita harus mencari selisih antar angka yang berdekatan.',
        keyPoints: [
          'Hitung selisih dari angka kedua dikurangi angka pertama.',
          'Periksa apakah selisih tersebut sama untuk angka berikutnya.',
          'Aturan bisa berupa pertambahan (+) atau pengurangan (-).'
        ],
        example: {
          soal: 'Lengkapi pola bilangan berikut: 1.000, 1.300, 1.600, ...!',
          penyelesaian: 'Selisih pola adalah +300. Angka berikutnya: 1.600 + 300 = 1.900.'
        },
        rakaHint: 'Pola bilangan seperti sandi rahasia detektif, temukan kuncinya! 🕵️',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '➕',
        title: 'Penjumlahan Tanpa Menyimpan',
        subtitle: 'Penjumlahan Susun Sederhana',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Menjumlahkan dua bilangan ribuan paling mudah dilakukan dengan cara susun ke bawah. Sejajarkan angka sesuai nilai tempatnya dan jumlahkan dari kanan.',
        keyPoints: [
          'Sejajarkan satuan dengan satuan, puluhan dengan puluhan, dst.',
          'Jumlahkan kolom demi kolom dari posisi satuan (kanan) ke ribuan (kiri).',
          'Hasil penjumlahan tiap kolom di bawah 10.'
        ],
        example: {
          soal: 'Hitung hasil dari 4.130 + 2.540!',
          penyelesaian: 'Susun: 0+0=0, 3+4=7, 1+5=6, 4+2=6. Hasilnya adalah 6.670.'
        },
        rakaHint: 'Penjumlahan susun tanpa menyimpan adalah teknik paling dasar dan mudah! ➕',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '➕',
        title: 'Penjumlahan Dengan Menyimpan',
        subtitle: 'Teknik Menyimpan Puluhan',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Jika hasil penjumlahan pada suatu kolom bernilai 10 atau lebih, kita menuliskan angka satuannya saja dan menyimpan angka puluhannya ke kolom sebelah kiri.',
        keyPoints: [
          'Tulis angka satuan hasil penjumlahan di bawah.',
          'Tulis angka simpanan (1) di atas kolom sebelah kirinya.',
          'Jangan lupa menambahkan angka simpanan tersebut saat menghitung kolom berikutnya.'
        ],
        example: {
          soal: 'Hitung hasil dari 3.560 + 1.280!',
          penyelesaian: 'Kolom satuan: 0+0=0. Kolom puluhan: 6+8=14 (tulis 4, simpan 1). Kolom ratusan: 5+2+simpanan 1=8. Kolom ribuan: 3+1=4. Hasil: 4.840.'
        },
        rakaHint: 'Letakkan angka simpanan kecil di atas kolom agar kamu tidak lupa menjumlahkannya! ➕',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '➖',
        title: 'Pengurangan Tanpa Meminjam',
        subtitle: 'Pengurangan Susun Sederhana',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Pengurangan susun ke bawah dikerjakan dari kolom paling kanan (satuan) ke kolom paling kiri (ribuan). Setiap angka bagian atas lebih besar dari angka di bawahnya.',
        keyPoints: [
          'Sejajarkan nilai tempat kedua bilangan.',
          'Kurangkan angka di atas dengan angka di bawahnya pada kolom yang sama.'
        ],
        example: {
          soal: 'Hitung hasil dari 5.750 - 2.310!',
          penyelesaian: 'Susun: 0-0=0, 5-1=4, 7-3=4, 5-2=3. Hasilnya adalah 3.440.'
        },
        rakaHint: 'Sangat mudah jika angka di atas selalu lebih besar dari angka di bawah! ➖',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '➖',
        title: 'Pengurangan Dengan Meminjam',
        subtitle: 'Teknik Meminjam Kolom Kiri',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Jika angka bagian atas pada suatu kolom lebih kecil dari angka bagian bawah, kita harus meminjam 1 (bernilai 10) dari kolom sebelah kiri.',
        keyPoints: [
          'Tambahkan 10 ke angka yang kurang tersebut.',
          'Kurangi angka di kolom sebelah kiri yang dipinjam sebanyak 1.',
          'Lakukan pengurangan pada kolom tersebut seperti biasa.'
        ],
        example: {
          soal: 'Hitung hasil dari 4.320 - 1.150!',
          penyelesaian: 'Satuan: 0-0=0. Puluhan: 2-5 tidak cukup, pinjam 1 dari ratusan (3 menjadi 2, 2 menjadi 12). 12-5=7. Ratusan: 2-1=1. Ribuan: 4-1=3. Hasil: 3.170.'
        },
        rakaHint: 'Segera coret dan kurangi angka kiri yang dipinjam agar tidak keliru menghitung! ➖',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Evaluasi Bilangan 10.000',
        subtitle: 'Ringkasan Kasus Misi 1',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Hebat! Kamu telah menguasai konsep dasar bilangan sampai dengan 10.000. Kemampuan ini adalah bekal utama untuk menjadi Detektif Matematika yang hebat.',
        keyPoints: [
          'Memahami nilai tempat membantu menghindari kesalahan hitung data.',
          'Penjumlahan dan pengurangan susun sangat berguna untuk memeriksa transaksi.',
          'Pola bilangan melatih logika analisis detektif.'
        ],
        example: {
          soal: 'Sena memiliki tabungan 4 lembar Rp2.000 dan 1 lembar Rp1.000. Berapa total tabungan Sena?',
          penyelesaian: 'Total = (4 × Rp2.000) + Rp1.000 = Rp8.000 + Rp1.000 = Rp9.000.'
        },
        rakaHint: 'Gunakan semua pengetahuan ribuanmu untuk menyelesaikan kasus di TKP 1! Semangat! 🏆',
        svgType: 'variable'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '✖️',
        title: 'Konsep Perkalian Dasar',
        subtitle: 'Penjumlahan Berulang',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Perkalian adalah penjumlahan berulang dari suatu bilangan yang sama. Memahami perkalian dasar membantu detektif menghitung barang bukti berkelompok dengan cepat.',
        keyPoints: [
          'Rumus: a × b artinya menjumlahkan b sebanyak a kali.',
          'Contoh: 3 × 4 = 4 + 4 + 4 = 12.',
          'Angka pertama adalah jumlah kelompok, angka kedua adalah isi per kelompok.'
        ],
        example: {
          soal: 'Tuliskan 4 × 5 dalam konsep penjumlahan berulang dan hitung hasilnya!',
          penyelesaian: '4 × 5 = 5 + 5 + 5 + 5 = 20.'
        },
        rakaHint: 'Ingat! 4 × 5 artinya ada 4 piring yang masing-masing berisi 5 jeruk! 🕵️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '⚡',
        title: 'Tabel Perkalian Dasar',
        subtitle: 'Kunci Hitung Cepat',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Menghafal perkalian dasar 1 sampai 10 sangat membantu mempercepat analisis data di lapangan. Ada pola menarik yang bisa kita hafalkan dengan mudah.',
        keyPoints: [
          'Perkalian angka 5 selalu berakhir dengan angka 0 atau 5.',
          'Perkalian angka 9 memiliki jumlah digit hasil yang selalu bernilai 9 (misal: 9×3 = 27 -> 2+7=9).',
          'Setiap bilangan dikalikan 0 hasilnya selalu 0.'
        ],
        example: {
          soal: 'Berapakah hasil dari 7 × 8 dan 9 × 6?',
          penyelesaian: '7 × 8 = 56, sedangkan 9 × 6 = 54.'
        },
        rakaHint: 'Perbanyak latihan tabel perkalian agar hitunganmu di lapangan secepat kilat! ⚡',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '⚖️',
        title: 'Sifat Komutatif Perkalian',
        subtitle: 'Sifat Pertukaran',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Perkalian memiliki sifat komutatif (pertukaran). Ini berarti jika posisi kedua angka dibalik, hasil perkaliannya akan tetap sama besar.',
        keyPoints: [
          'Rumus: a × b = b × a.',
          'Contoh: 3 × 8 = 24, dan 8 × 3 = 24.',
          'Sifat ini mempermudah kita saat menghitung perkalian angka besar.'
        ],
        example: {
          soal: 'Buktikan sifat komutatif pada perkalian 5 × 6!',
          penyelesaian: '5 × 6 = 30 dan 6 × 5 = 30. Terbukti hasilnya sama.'
        },
        rakaHint: 'Jika sulit menghitung 3 × 9, kamu bisa menghitung 9 × 3 yang hasilnya sama-sama 27! ⚖️',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '🧱',
        title: 'Perkalian Bersusun Sederhana',
        subtitle: 'Mengalikan Puluhan',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Untuk mengalikan bilangan puluhan dengan satuan, kita menggunakan cara bersusun ke bawah. Kalikan satuan terlebih dahulu, baru kalikan puluhannya.',
        keyPoints: [
          'Sejajarkan angka puluhan dan satuan ke bawah.',
          'Kalikan digit satuan bawah dengan satuan atas, lalu dengan puluhan atas.',
          'Tulis hasil perkaliannya di bawah garis pembatas.'
        ],
        example: {
          soal: 'Hitung hasil perkalian bersusun dari 12 × 4!',
          penyelesaian: 'Kolom satuan: 4 × 2 = 8. Kolom puluhan: 4 × 1 = 4. Hasilnya adalah 48.'
        },
        rakaHint: 'Tetap sejajarkan posisi satuan dan puluhan saat menuliskan hasilnya! 🧱',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🚀',
        title: 'Perkalian Angka 10 dan 100',
        subtitle: 'Trik Cepat Menambah Nol',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Mengalikan bilangan cacah dengan angka 10, 100, atau 1.000 sangatlah mudah. Kita cukup menambahkan digit angka nol di belakang bilangan yang dikalikan.',
        keyPoints: [
          'Perkalian dengan 10: Tambahkan satu angka 0 di belakangnya. (a × 10 = a0).',
          'Perkalian dengan 100: Tambahkan dua angka 0 di belakangnya. (a × 100 = a00).',
          'Trik ini menghemat waktu detektif saat menghitung logistik besar.'
        ],
        example: {
          soal: 'Berapakah hasil dari 7 × 10 dan 15 × 100?',
          penyelesaian: '7 × 10 = 70. 15 × 100 = 1.500.'
        },
        rakaHint: 'Sangat cepat dan praktis! Simpan trik nol ini baik-baik! 🚀',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '➗',
        title: 'Konsep Pembagian Dasar',
        subtitle: 'Pengurangan Berulang Sampai Habis',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Pembagian adalah pengurangan berulang dari suatu bilangan sampai habis (hasilnya 0). Pembagian digunakan untuk membagi rata barang bukti atau logistik.',
        keyPoints: [
          'Rumus: a ÷ b artinya mengurangi a dengan b secara berulang sampai bernilai 0.',
          'Banyaknya pengurangan adalah hasil pembagiannya.',
          'Pembagian merupakan operasi kebalikan dari perkalian.'
        ],
        example: {
          soal: 'Hitung pembagian 12 ÷ 3 menggunakan pengurangan berulang!',
          penyelesaian: '12 - 3 - 3 - 3 - 3 = 0 (pengurangan dilakukan sebanyak 4 kali). Jadi 12 ÷ 3 = 4.'
        },
        rakaHint: 'Pembagian adalah membagi sesuatu menjadi beberapa bagian yang sama rata dan adil! ➗',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🍰',
        title: 'Pembagian Habis Dibagi',
        subtitle: 'Sisa Nol',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Jika sebuah bilangan dikurangi secara berulang oleh pembaginya dan pas menyentuh angka 0, maka bilangan tersebut dikatakan habis dibagi (sisanya adalah 0).',
        keyPoints: [
          'Contoh: 15 ÷ 3 = 5 (pas dikurangi 5 kali tanpa ada sisa).',
          'Sebagian besar soal pembagian dasar di SD menggunakan pembagian habis.',
          'Ini digunakan untuk mendistribusikan barang tanpa ada sisa.'
        ],
        example: {
          soal: 'Apakah 24 habis dibagi oleh 6? Berapa hasilnya?',
          penyelesaian: '24 - 6 - 6 - 6 - 6 = 0. Ya, 24 habis dibagi 6 dengan hasil 4.'
        },
        rakaHint: 'Jika suatu bilangan habis dibagi, semua anggota kelompok mendapatkan bagian yang sama tanpa sisa! 🍰',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🍎',
        title: 'Pembagian Bersisa',
        subtitle: 'Ada Sisa yang Tertinggal',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Dalam kehidupan nyata, tidak semua benda bisa dibagi habis secara rata. Kadang ada sisa yang tertinggal karena angka tidak bisa dibagi habis oleh pembaginya.',
        keyPoints: [
          'Contoh: 17 ÷ 3 = 5 sisa 2 (karena 5 × 3 = 15, lalu 17 - 15 = 2).',
          'Sisa pembagian harus selalu lebih kecil dari bilangan pembagi.',
          'Rumus: Bilangan = (Hasil × Pembagi) + Sisa.'
        ],
        example: {
          soal: 'Tentukan hasil dan sisa dari pembagian 22 ÷ 5!',
          penyelesaian: 'Perkalian 5 terdekat yang di bawah 22 adalah 5 × 4 = 20. Sisa = 22 - 20 = 2. Hasil: 4 sisa 2.'
        },
        rakaHint: 'Perhatikan baik-baik sisa pembagian untuk memecahkan teka-teki kantong barang bukti! 🍎',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🔄',
        title: 'Hubungan Perkalian & Pembagian',
        subtitle: 'Dua Sisi Mata Uang',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Perkalian dan pembagian saling berhubungan erat. Jika kamu mengetahui satu fakta perkalian, kamu otomatis mengetahui fakta pembagiannya.',
        keyPoints: [
          'Jika a × b = c, maka c ÷ b = a dan c ÷ a = b.',
          'Contoh: Karena 7 × 8 = 56, maka 56 ÷ 8 = 7 dan 56 ÷ 7 = 8.',
          'Memahami hubungan ini membantu detektif memeriksa kebenaran hitungan pembagian.'
        ],
        example: {
          soal: 'Gunakan hubungan perkalian untuk membuktikan bahwa 45 ÷ 9 = 5!',
          penyelesaian: 'Karena 5 × 9 = 45, maka terbukti benar bahwa 45 ÷ 9 = 5.'
        },
        rakaHint: 'Hafal perkalian otomatis membuatmu jago pembagian! Keduanya seperti sahabat pena! 🔄',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '📦',
        title: 'Kasus Logistik Desa Padi',
        subtitle: 'Rangkuman Kasus Pertemuan 3',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Selamat! Kamu telah menguasai perkalian dan pembagian bilangan cacah sampai 100. Keterampilan ini sangat penting untuk menyidik selisih inventaris di lumbung.',
        keyPoints: [
          'Perkalian digunakan saat menggabungkan kelompok barang bukti yang sama.',
          'Pembagian digunakan saat membagi rata logistik kepada saksi atau pelapor.',
          'Sisa pembagian melatih ketelitian mencatat barang yang tercecer.'
        ],
        example: {
          soal: 'Sena menata 8 keranjang padi. Setiap keranjang berisi 7 ikat padi. Berapa total ikat padi seluruhnya?',
          penyelesaian: 'Total = 8 × 7 = 56 ikat padi.'
        },
        rakaHint: 'Sekarang kamu siap menyisir kasus Beringharjo dengan senjata perkalian & pembagianmu! 📦',
        svgType: 'variable'
      }
    ],
    "pertemuan-4": [
      {
        page: 1,
        emoji: '⚖️',
        title: 'Operasi Campuran: KABATAKU',
        subtitle: 'Urutan Kekuatan Operasi',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Dalam matematika, operasi hitung campuran memiliki aturan urutan pengerjaan yang wajib diikuti agar hasilnya seragam. Urutan ini disingkat KABATAKU.',
        keyPoints: [
          'KABATAKU: Kali, Bagi, Tambah, Kurang.',
          'Operasi perkalian (×) dan pembagian (÷) sama kuat.',
          'Operasi penjumlahan (+) dan pengurangan (-) sama kuat.',
          'Perkalian dan pembagian lebih kuat daripada penjumlahan dan pengurangan.'
        ],
        example: {
          soal: 'Hitunglah hasil dari operasi campuran berikut: 5 + 3 × 4!',
          penyelesaian: 'Dahulukan perkalian: 3 × 4 = 12. Lakukan penjumlahan: 5 + 12 = 17.'
        },
        rakaHint: 'Ingat! Jangan menghitung urut dari kiri jika ada perkalian di sebelah kanan! Dahulukan perkalian! ⚖️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '👑',
        title: 'Prioritas Tanda Kurung',
        subtitle: 'Kekuatan Tertinggi Kurung',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Jika dalam soal terdapat operasi hitung di dalam tanda kurung ( ), maka operasi tersebut memiliki kasta tertinggi dan harus dikerjakan paling pertama.',
        keyPoints: [
          'Dahulukan hitungan di dalam kurung ( ) tanpa terkecuali.',
          'Setelah kurung selesai, lanjutkan ke perkalian/pembagian.',
          'Terakhir, kerjakan penjumlahan/pengurangan dari kiri ke kanan.'
        ],
        example: {
          soal: 'Hitung hasil dari (5 + 3) × 4!',
          penyelesaian: 'Dahulukan kurung: 5 + 3 = 8. Lakukan perkalian: 8 × 4 = 32. (Hasilnya berbeda jauh dengan halaman sebelumnya!)'
        },
        rakaHint: 'Tanda kurung adalah raja! Selesaikan hitungan di dalam istana kurung terlebih dahulu! 👑',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📝',
        title: 'Latihan KABATAKU Tanpa Kurung',
        subtitle: 'Menguji Ketajaman Logika',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mari berlatih menyelesaikan soal campuran tanpa kurung. Ingat untuk memindai tanda perkalian atau pembagian terlebih dahulu sebelum menjumlahkan.',
        keyPoints: [
          'Pindai operasi perkalian atau pembagian dari kiri ke kanan.',
          'Selesaikan perkalian/pembagian tersebut, tuliskan hasilnya.',
          'Terakhir, selesaikan penjumlahan atau pengurangan.'
        ],
        example: {
          soal: 'Hitung hasil dari 20 - 12 ÷ 3!',
          penyelesaian: 'Dahulukan pembagian: 12 ÷ 3 = 4. Lakukan pengurangan: 20 - 4 = 16.'
        },
        rakaHint: 'Latih matamu seperti elang untuk memburu tanda kali dan bagi terlebih dahulu! 📝',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📝',
        title: 'Latihan KABATAKU Dengan Kurung',
        subtitle: 'Mengikuti Perintah Kurung',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Soal campuran dengan tanda kurung menuntut kedisiplinan hitung. Dahulukan kurung meskipun di dalamnya hanya berisi penjumlahan atau pengurangan biasa.',
        keyPoints: [
          'Cari tanda kurung ( ), hitung isinya terlebih dahulu.',
          'Tulis hasil antara di bawah soal.',
          'Selesaikan sisa operasi sesuai aturan KABATAKU.'
        ],
        example: {
          soal: 'Hitung hasil dari 2 × (15 - 5) ÷ 4!',
          penyelesaian: 'Dahulukan kurung: 15 - 5 = 10. Soal menjadi: 2 × 10 ÷ 4 = 20 ÷ 4 = 5.'
        },
        rakaHint: 'Tanda kurung mengubah aturan kekuatan biasa. Patuhi tanda kurung! 🕵️',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '🪙',
        title: 'Mengenal Mata Uang Rupiah',
        subtitle: 'Pecahan Logam & Kertas',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Sebagai detektif, kita harus mengenal pecahan nilai mata uang Rupiah sampai dengan Rp10.000 untuk memecahkan kasus selisih keuangan di pasar tradisional.',
        keyPoints: [
          'Uang logam yang beredar: Rp100, Rp200, Rp500, Rp1.000.',
          'Uang kertas yang beredar: Rp1.000, Rp2.000, Rp5.000, Rp10.000.',
          'Memahami nilai nominal uang mempermudah penyelidikan kasus transaksi palsu.'
        ],
        example: {
          soal: 'Sebutkan 3 jenis pecahan uang kertas di bawah Rp10.000!',
          penyelesaian: 'Uang kertas Rp1.000, Rp2.000, dan Rp5.000.'
        },
        rakaHint: 'Pecahan uang kertas memiliki warna dan gambar pahlawan yang berbeda untuk membedakannya! 🪙',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '✍️',
        title: 'Cara Menulis Lambang Uang',
        subtitle: 'Aturan Penulisan Rupiah',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Menulis nilai uang Rupiah dalam matematika memiliki aturan baku. Ini ditulis diawali dengan simbol Rp tanpa spasi dan diakhiri dengan tanda koma nol-nol (,00).',
        keyPoints: [
          'Gunakan simbol "Rp" di depan angka.',
          'Jangan berikan spasi antara Rp dengan angka nominalnya.',
          'Sisipkan koma dan dua angka nol di belakang (,00) untuk menandakan rupiah utuh.'
        ],
        example: {
          soal: 'Tuliskan "tiga ribu lima ratus rupiah" sesuai aturan penulisan uang!',
          penyelesaian: 'Ditulis menjadi: Rp3.500,00.'
        },
        rakaHint: 'Ketelitian menuliskan simbol Rupiah mencerminkan profesionalitas seorang Detektif Matematika! ✍️',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🛍️',
        title: 'Menaksir Harga Barang',
        subtitle: 'Perkiraan Cepat Belanja',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Menaksir harga adalah memperkirakan total belanja secara cepat dengan membulatkan harga barang ke ribuan terdekat agar uang pembayaran kita cukup.',
        keyPoints: [
          'Membantu mempercepat transaksi tanpa kalkulator.',
          'Membulatkan angka ke atas agar tidak kekurangan uang di kasir.',
          'Sangat berguna saat berbelanja di pasar tradisional Beringharjo.'
        ],
        example: {
          soal: 'Taksirlah total harga jika membeli sabun Rp2.900 dan odol Rp4.100!',
          penyelesaian: 'Bulatkan sabun ke Rp3.000 dan odol ke Rp4.000. Taksiran total = Rp3.000 + Rp4.000 = Rp7.000.'
        },
        rakaHint: 'Taksiran yang baik selalu menyiapkan sedikit uang lebih agar aman! 🛍️',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🛒',
        title: 'Menghitung Total Belanjaan',
        subtitle: 'Menggabungkan Harga Barang',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Menghitung total belanjaan asli dilakukan dengan menjumlahkan seluruh harga barang. Gunakan perkalian jika membeli beberapa barang yang sama.',
        keyPoints: [
          'Rumus barang sejenis: Banyak Barang × Harga Satuan.',
          'Jumlahkan semua sub-total harga barang yang dibeli.',
          'Sangat berguna untuk mendeteksi kecurangan nota kasir.'
        ],
        example: {
          soal: 'Raka membeli 3 buah bolpoin seharga Rp2.500 per buah dan sebuah penggaris seharga Rp1.500. Berapa total belanjaan Raka?',
          penyelesaian: 'Sub-total bolpoin = 3 × Rp2.500 = Rp7.500. Total Belanja = Rp7.500 + Rp1.500 = Rp9.000.'
        },
        rakaHint: 'Gunakan operasi perkalian terlebih dahulu untuk menyederhanakan penjumlahan barang yang sejenis! 🛒',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '💵',
        title: 'Menghitung Uang Kembalian',
        subtitle: 'Mengurangi Uang Pembayaran',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Uang kembalian adalah selisih antara nominal uang pembayaran yang kita serahkan kepada penjual dengan total harga belanjaan yang harus kita bayar.',
        keyPoints: [
          'Rumus: Uang Kembalian = Uang Bayar - Total Belanja.',
          'Uang bayar harus bernilai lebih besar atau sama dengan total belanjaan.',
          'Jika nominal uang bayar pas, maka uang kembaliannya adalah Rp0.'
        ],
        example: {
          soal: 'Sena membayar belanjaan sebesar Rp7.500 menggunakan selembar uang Rp10.000. Berapa uang kembalian yang diterima Sena?',
          penyelesaian: 'Kembalian = Rp10.000 - Rp7.500 = Rp2.500.'
        },
        rakaHint: 'Selalu hitung ulang uang kembalianmu sebelum beranjak dari meja kasir! 💵',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🕵️',
        title: 'Kasus Akhir: Keuangan Lumbung',
        subtitle: 'Laporan Investigasi',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Luar biasa! Kamu telah menuntaskan seluruh materi Bab 1. Semua teori dari nilai tempat, operasi susun, KABATAKU, hingga uang kembalian akan kamu pakai di TKP.',
        keyPoints: [
          'Gunakan KABATAKU untuk membongkar teka-teki sandi gerobak padi.',
          'Ubah cerita kasus keuangan menjadi kalimat matematika yang benar.',
          'Kirimkan berkas investigasi finalmu dengan penuh rasa bangga!'
        ],
        example: {
          soal: 'Pak Tani menjual 5 ikat padi dengan harga Rp1.500 per ikat. Ia ingin membeli pupuk seharga Rp6.000. Berapa sisa uang Pak Tani?',
          penyelesaian: 'Pendapatan = 5 × Rp1.500 = Rp7.500. Sisa uang = Rp7.500 - Rp6.000 = Rp1.500.'
        },
        rakaHint: 'Kini kamu siap memecahkan Kasus Akhir gerobak padi yang hilang! Selamat bertugas, Detektif! 🕵️',
        svgType: 'variable'
      }
    ]
  },
  "c4-2": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '🍰',
        title: 'Pengenalan Pecahan',
        subtitle: 'Konsep Membagi Bagian',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Selamat datang di Bab Pecahan! Pecahan digunakan untuk menyatakan bagian dari suatu benda utuh yang dibagi menjadi beberapa bagian yang sama besar.',
        keyPoints: [
          'Pecahan terdiri dari Pembilang (bagian atas) dan Penyebut (bagian bawah).',
          'Pembilang menunjukkan bagian yang diambil/diarsir.',
          'Penyebut menunjukkan jumlah seluruh bagian yang sama besar.'
        ],
        example: {
          soal: 'Jika sebuah pizza dipotong menjadi 4 bagian sama besar, dan Rara makan 1 bagian, tulis bentuk pecahannya!',
          penyelesaian: '1 bagian yang dimakan dari total 4 bagian ditulis sebagai pecahan 1/4 (satu per empat).'
        },
        rakaHint: 'Ingat! Bagian-bagian pemotong harus benar-benar sama besar agar adil! 🍰',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '🍕',
        title: 'Visualisasi Pecahan',
        subtitle: 'Melihat Pecahan Lewat Gambar',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Melihat pecahan lewat gambar mempermudah pemahaman kita. Kita mengarsir daerah gambar sesuai nilai pembilang dari pecahan tersebut.',
        keyPoints: [
          'Sebuah lingkaran dibagi 2, diarsir 1 bagian bernilai 1/2.',
          'Sebuah persegi dibagi 8, diarsir 3 bagian bernilai 3/8.',
          'Penyebut digambarkan dengan jumlah seluruh kotak pembagi.'
        ],
        example: {
          soal: 'Gambarkan pecahan 3/4 menggunakan kotak persegi panjang!',
          penyelesaian: 'Buat persegi panjang, bagi menjadi 4 kolom sama besar, lalu arsir 3 kolom di antaranya. 🟥🟥🟥⬜'
        },
        rakaHint: 'Visualisasi pecahan membantu detektif membagi rata logistik di lapangan! 🍕',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🍰',
        title: 'Konsep Pecahan Senilai',
        subtitle: 'Nilai Sama Bentuk Berbeda',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Pecahan senilai adalah beberapa pecahan yang memiliki nilai atau ukuran yang sama besar, meskipun angka pembilang dan penyebutnya tertulis berbeda.',
        keyPoints: [
          'Pecahan 1/2 memiliki nilai yang sama dengan 2/4.',
          'Makan setengah loyang pizza sama kenyangnya dengan makan dua potong dari pizza yang dibagi empat.',
          'Pembilang dan penyebut berubah nilainya tapi proporsinya tetap.'
        ],
        example: {
          soal: 'Sebutkan satu pecahan lain yang senilai dengan pecahan 3/6!',
          penyelesaian: 'Pecahan 3/6 senilai dengan 1/2 (karena ukurannya sama-sama setengah dari penyebut).'
        },
        rakaHint: 'Proporsi yang sama melahirkan pecahan senilai yang indah! 🍰',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '✖️',
        title: 'Mencari Pecahan Senilai (Perkalian)',
        subtitle: 'Mengalikan Pembilang & Penyebut',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Cara termudah mencari pecahan senilai adalah dengan mengalikan pembilang dan penyebut pecahan tersebut dengan angka bulat yang sama (mulai dari 2, 3, dst).',
        keyPoints: [
          'Kalikan angka pembilang (atas) dengan n.',
          'Kalikan angka penyebut (bawah) dengan n yang sama.',
          'Rumus: a/b = (a × n) / (b × n).'
        ],
        example: {
          soal: 'Tentukan pecahan senilai dari 2/3 dengan mengalikannya dengan angka 3!',
          penyelesaian: 'Pembilang: 2 × 3 = 6. Penyebut: 3 × 3 = 9. Jadi 2/3 senilai dengan 6/9.'
        },
        rakaHint: 'Jangan pilih angka 1 atau 0 untuk mengalikan pecahan senilai! ✖️',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '➗',
        title: 'Mencari Pecahan Senilai (Pembagian)',
        subtitle: 'Membagi Pembilang & Penyebut',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Pecahan senilai juga bisa didapatkan dengan membagi pembilang dan penyebut dengan angka pembagi yang sama yang bisa membagi habis keduanya.',
        keyPoints: [
          'Bagi angka pembilang dengan n.',
          'Bagi angka penyebut dengan n yang sama.',
          'Rumus: a/b = (a ÷ n) / (b ÷ n).'
        ],
        example: {
          soal: 'Tentukan pecahan senilai dari 4/8 dengan membaginya dengan angka 2!',
          penyelesaian: 'Pembilang: 4 ÷ 2 = 2. Penyebut: 8 ÷ 2 = 4. Jadi 4/8 senilai dengan 2/4.'
        },
        rakaHint: 'Pembagi harus bisa membagi habis kedua angka tanpa sisa desimal! ➗',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '✂️',
        title: 'Menyederhanakan Pecahan',
        subtitle: 'Memperkecil Angka Pecahan',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Menyederhanakan pecahan adalah mengubah pecahan tersebut menjadi pecahan senilai yang angka-angkanya paling kecil dengan cara membaginya terus menerus.',
        keyPoints: [
          'Bagi pembilang dan penyebut dengan angka yang sama sampai tidak bisa dibagi lagi.',
          'Pecahan paling sederhana tidak memiliki angka pembagi bersama selain 1.',
          'Sangat berguna untuk menyajikan data laporan yang ringkas.'
        ],
        example: {
          soal: 'Sederhanakan pecahan 12/16 sampai ke bentuk paling sederhana!',
          penyelesaian: 'Bagi dengan 4: (12÷4)/(16÷4) = 3/4. Karena 3/4 tidak bisa dibagi lagi oleh angka lain, maka 3/4 adalah bentuk paling sederhana.'
        },
        rakaHint: 'Jika kedua angka genap, kamu selalu bisa memulainya dengan membaginya dengan 2! ✂️',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🧩',
        title: 'Mengenal Pecahan Campuran',
        subtitle: 'Campuran Bulat dan Pecahan',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Pecahan campuran adalah pecahan yang terdiri dari satu bagian bilangan bulat utuh dan satu bagian pecahan biasa. Terjadi jika pembilang lebih besar dari penyebut.',
        keyPoints: [
          'Contoh: 1 1/2 dibaca "satu setengah".',
          'Pecahan biasa 5/3 nilainya lebih dari 1 utuh, maka ditulis sebagai pecahan campuran.',
          'Bilangan bulat utuh diletakkan di depan pecahan.'
        ],
        example: {
          soal: 'Sebutkan contoh penulisan pecahan campuran yang kamu ketahui!',
          penyelesaian: '2 3/4 (dua tiga per empat) atau 3 1/3 (tiga sepertiga).'
        },
        rakaHint: 'Pecahan campuran menunjukkan bahwa kamu memiliki benda utuh ditambah sisa potongannya! 🍕',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🔄',
        title: 'Pecahan Biasa ke Campuran',
        subtitle: 'Mengubah Bentuk Tidak Biasa',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mengubah pecahan biasa (dengan pembilang > penyebut) ke pecahan campuran dilakukan dengan cara pembagian bersisa.',
        keyPoints: [
          'Bagi pembilang dengan penyebutnya.',
          'Hasil bagi bulat ditaruh di depan sebagai bilangan utuh.',
          'Sisa pembagian ditaruh di atas sebagai pembilang baru pecahan.'
        ],
        example: {
          soal: 'Ubah pecahan biasa 8/3 menjadi pecahan campuran!',
          penyelesaian: '8 dibagi 3 adalah 2 (karena 2×3=6), sisa 2 (8-6=2). Maka pecahan campurannya adalah 2 2/3.'
        },
        rakaHint: 'Penyebut di bagian bawah pecahan tidak pernah berubah saat konversi! 🔄',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🔄',
        title: 'Pecahan Campuran ke Biasa',
        subtitle: 'Konversi Sebaliknya',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Mengubah pecahan campuran menjadi pecahan biasa dilakukan dengan mengalikan bilangan bulat dengan penyebut, lalu menjumlahkannya dengan pembilang.',
        keyPoints: [
          'Rumus: c a/b = ((c × b) + a) / b.',
          'Penyebut di bawah tetap sama.',
          'Hasil penjumlahan menjadi pembilang baru pecahan biasa.'
        ],
        example: {
          soal: 'Ubah pecahan campuran 3 1/4 menjadi pecahan biasa!',
          penyelesaian: 'Pembilang baru = (3 × 4) + 1 = 12 + 1 = 13. Penyebut = 4. Hasil pecahan biasa = 13/4.'
        },
        rakaHint: 'Kalikan ke bawah, lalu tambahkan ke atas! Itulah kunci konversi cepat! 🔄',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Evaluasi Pecahan Bagian 1',
        subtitle: 'Rangkuman Konsep Dasar Pecahan',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Hebat! Kamu telah menyelesaikan konsep dasar pengenalan pecahan senilai, menyederhanakan pecahan, dan pecahan campuran. Pengetahuan ini sangat berguna untuk membandingkan porsi barang bukti.',
        keyPoints: [
          'Pecahan senilai mempermudah penyelarasan skala ukuran benda.',
          'Menyederhanakan pecahan mempercepat perbandingan angka.',
          'Pecahan campuran menyederhanakan penulisan angka yang lebih dari satu.'
        ],
        example: {
          soal: 'Sederhanakan pecahan 10/20 dan ubah 5/2 ke pecahan campuran!',
          penyelesaian: '10/20 disederhanakan menjadi 1/2. Pecahan biasa 5/2 diubah menjadi campuran 2 1/2.'
        },
        rakaHint: 'Mantap! Mari bersiap untuk masuk ke pembandingan dan urutan pecahan! 🏆',
        svgType: 'variable'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '⚖️',
        title: 'Membandingkan Pecahan',
        subtitle: 'Penyebut Sama',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Membandingkan dua pecahan yang memiliki penyebut (angka bawah) yang sama sangatlah mudah. Kita hanya perlu membandingkan angka pembilangnya (angka atas).',
        keyPoints: [
          'Penyebut sama berarti ukuran potongannya sama besar.',
          'Semakin besar angka pembilangnya, semakin besar nilai pecahannya.',
          'Contoh: 3/5 lebih besar daripada 1/5, ditulis 3/5 > 1/5.'
        ],
        example: {
          soal: 'Bandingkan pecahan 2/7 dengan 5/7!',
          penyelesaian: 'Penyebut sama (7). Bandingkan pembilang: 2 < 5. Jadi: 2/7 < 5/7.'
        },
        rakaHint: 'Cukup lihat angka atas jika angka bawahnya sudah kembar! ⚖️',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '⚖️',
        title: 'Membandingkan Pecahan',
        subtitle: 'Penyebut Berbeda',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Jika penyebut pecahan berbeda, kita tidak bisa langsung membandingkan pembilangnya karena ukuran potongannya berbeda. Kita harus menyamakan penyebutnya terlebih dahulu.',
        keyPoints: [
          'Bisa menggunakan metode KPK penyebut untuk mencari pecahan senilai.',
          'Atau gunakan cara kilat: perkalian silang.',
          'Kali silang: pembilang pertama dikali penyebut kedua, dan sebaliknya.'
        ],
        example: {
          soal: 'Bandingkan pecahan 2/3 dengan 3/4!',
          penyelesaian: 'Kali silang: (2 × 4) dibanding (3 × 3) -> 8 dibanding 9. Karena 8 < 9, maka: 2/3 < 3/4.'
        },
        rakaHint: 'Metode kali silang adalah trik rahasia detektif untuk pembandingan kilat! ⚡',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '🍕',
        title: 'Ilustrasi Perbandingan Pecahan',
        subtitle: 'Melihat Perbandingan Visual',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Melihat perbandingan pecahan secara visual membantu memvalidasi hitungan perkalian silang kita. Bagian pizza yang diarsir akan terlihat jelas ukurannya.',
        keyPoints: [
          'Pecahan 1/2 mengarsir setengah lingkaran.',
          'Pecahan 1/3 mengarsir sepertiga lingkaran.',
          'Secara visual terlihat bahwa daerah arsir 1/2 lebih luas dari 1/3.'
        ],
        example: {
          soal: 'Buktikan secara gambar bahwa 1/2 > 1/4!',
          penyelesaian: 'Arsir 1/2 dari persegi panjang 🟥⬜, arsir 1/4 dari persegi panjang 🟥⬜⬜⬜. Daerah arsir 1/2 jelas lebih besar.'
        },
        rakaHint: 'Gunakan gambar bantuan jika kamu ragu dengan hasil hitungan silangmu! 🖼️',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '📈',
        title: 'Mengurutkan Pecahan: Penyebut Sama',
        subtitle: 'Urutan Nilai Pembilang',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Mengurutkan beberapa pecahan yang penyebutnya sama dilakukan dengan menyusun pecahan-pecahan tersebut berdasarkan urutan angka pembilangnya.',
        keyPoints: [
          'Urutkan dari pembilang terkecil ke terbesar jika meminta urutan naik.',
          'Urutkan dari pembilang terbesar ke terkecil jika meminta urutan turun.',
          'Penyebut di bagian bawah tetap tidak berubah.'
        ],
        example: {
          soal: 'Urutkan pecahan berikut dari terkecil: 3/8, 1/8, 5/8, 2/8!',
          penyelesaian: 'Penyebut sama (8). Urutan pembilang: 1, 2, 3, 5. Urutan pecahan: 1/8, 2/8, 3/8, 5/8.'
        },
        rakaHint: 'Urutan pembilang mencerminkan langsung urutan pecahan penyebut sama! 📈',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📈',
        title: 'Mengurutkan Pecahan: Penyebut Beda',
        subtitle: 'Menyamakan Penyebut Dahulu',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Untuk mengurutkan pecahan berpenyebut berbeda, kita wajib mencari pecahan senilai dari masing-masing pecahan tersebut agar penyebutnya menjadi sama.',
        keyPoints: [
          'Cari kelipatan persekutuan (KPK) dari seluruh penyebut.',
          'Ubah seluruh pecahan ke pecahan senilai berpenyebut KPK tersebut.',
          'Urutkan pembilang baru yang dihasilkan.'
        ],
        example: {
          soal: 'Urutkan pecahan berikut dari terkecil: 1/2, 1/4, 3/4!',
          penyelesaian: 'KPK dari 2 dan 4 adalah 4. Ubah 1/2 menjadi 2/4. Pecahan menjadi: 2/4, 1/4, 3/4. Urutan dari terkecil: 1/4, 2/4 (1/2), 3/4.'
        },
        rakaHint: 'Samakan penyebut terlebih dahulu agar adil sebelum kamu menyusun urutannya! 📈',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '🔄',
        title: 'Mengenal Pecahan Desimal',
        subtitle: 'Pecahan dengan Tanda Koma',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Pecahan desimal adalah pecahan yang ditulis menggunakan tanda koma (,) sebagai pemisah bilangan bulat dengan bagian pecahan. Menggunakan sistem nilai tempat persepuluhan, perseratusan, dst.',
        keyPoints: [
          'Tanda koma menandakan pecahan desimal.',
          'Angka pertama di belakang koma menunjukkan per sepuluh (0,1 = 1/10).',
          'Angka kedua di belakang koma menunjukkan per seratus (0,01 = 1/100).'
        ],
        example: {
          soal: 'Tuliskan pecahan desimal dari pecahan biasa 3/10!',
          penyelesaian: '3 persepuluh ditulis sebagai desimal: 0,3.'
        },
        rakaHint: 'Pecahan desimal mempermudah pembacaan laporan data statistik kasus detektif! 📊',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🔄',
        title: 'Pecahan Biasa ke Desimal',
        subtitle: 'Mengubah Penyebut Menjadi Kelipatan 10',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Mengubah pecahan biasa ke desimal paling mudah dilakukan dengan mengubah penyebutnya menjadi 10, 100, atau 1.000 menggunakan perkalian pecahan senilai.',
        keyPoints: [
          'Ubah penyebut ke 10 (kalikan dengan angka sesuai).',
          'Tulis pembilang baru di belakang koma.',
          'Contoh: 1/2 dikalikan 5/5 menjadi 5/10, ditulis desimal 0,5.'
        ],
        example: {
          soal: 'Ubah pecahan biasa 3/5 menjadi pecahan desimal!',
          penyelesaian: 'Kalikan pembilang dan penyebut dengan 2 agar penyebut 10: (3×2)/(5×2) = 6/10. Ditulis desimal: 0,6.'
        },
        rakaHint: 'Jika penyebut tidak bisa diubah ke 10 atau 100, gunakan pembagian pistol bersusun (porogapit)! ✍️',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🔄',
        title: 'Mengenal Persen (%)',
        subtitle: 'Pecahan Per Seratus',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Persen adalah bentuk pecahan yang memiliki penyebut bernilai tetap, yaitu 100. Ditandai dengan simbol persen (%) di belakang angka.',
        keyPoints: [
          'Simbol % dibaca "persen" (per seratus).',
          'Pecahan 25/100 ditulis menjadi 25%.',
          'Pecahan 50/100 ditulis menjadi 50%.'
        ],
        example: {
          soal: 'Tuliskan bentuk persen dari pecahan biasa 75/100!',
          penyelesaian: 'Ditulis menjadi: 75%.'
        },
        rakaHint: 'Persen sangat sering digunakan untuk menuliskan diskon belanja atau porsi target kasus! 🏷️',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🔄',
        title: 'Pecahan Biasa ke Persen',
        subtitle: 'Mengubah Penyebut Menjadi 100',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Mengubah pecahan biasa menjadi persen dilakukan dengan cara mencari pecahan senilai yang penyebutnya bernilai tepat 100.',
        keyPoints: [
          'Cari angka pengali yang jika dikalikan penyebut menghasilkan 100.',
          'Kalikan pembilang dengan angka pengali tersebut.',
          'Tulis pembilang baru diikuti simbol %.'
        ],
        example: {
          soal: 'Ubah pecahan biasa 1/4 menjadi bentuk persen!',
          penyelesaian: 'Agar penyebut 4 menjadi 100, kalikan dengan 25: (1×25)/(4×25) = 25/100 = 25%.'
        },
        rakaHint: 'Beberapa pengali 100 yang sering dipakai: 2×50, 4×25, 5×20, 10×10! 💡',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Evaluasi Pecahan Bagian 2',
        subtitle: 'Rangkuman Perbandingan & Bentuk Pecahan',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Luar biasa! Kamu telah mempelajari cara membandingkan dan mengurutkan pecahan, serta mengonversinya ke bentuk desimal dan persen. Ini adalah bekal analisis data detektif tingkat tinggi.',
        keyPoints: [
          'Membandingkan pecahan berpenyebut beda melatih kejelian perkalian silang.',
          'Desimal dan persen adalah alternatif membaca porsi bagian data.',
          'Kombinasi bentuk pecahan mempermudah penyampaian laporan kasus.'
        ],
        example: {
          soal: 'Bandingkan 1/2 ... 3/4 dan ubah 2/5 ke desimal!',
          penyelesaian: 'Kali silang: 1×4 (4) < 2×3 (6). Jadi 1/2 < 3/4. Konversi desimal: 2/5 = 4/10 = 0,4.'
        },
        rakaHint: 'Satu langkah lagi menuju penguasaan operasi pecahan! Mari kita tuntaskan! 🏆',
        svgType: 'variable'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '➕',
        title: 'Penjumlahan Pecahan Penyebut Sama',
        subtitle: 'Menggabungkan Bagian Yang Sama',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Menjumlahkan dua pecahan berpenyebut sama sangatlah mudah. Karena ukuran bagiannya sudah sama, kita cukup menjumlahkan pembilangnya saja.',
        keyPoints: [
          'Rumus: a/c + b/c = (a + b)/c.',
          'Penyebut (c) di bagian bawah tetap tidak dijumlahkan.',
          'Contoh: 1/5 + 2/5 = 3/5.'
        ],
        example: {
          soal: 'Sena memakan 2/8 potong pizza, lalu Rara memakan 3/8 potong. Berapa total pizza yang dimakan?',
          penyelesaian: 'Total pizza = 2/8 + 3/8 = (2+3)/8 = 5/8 potong.'
        },
        rakaHint: 'Ingat! Jangan pernah menjumlahkan angka penyebut di bagian bawah! ➕',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '➕',
        title: 'Visualisasi Penjumlahan Pecahan',
        subtitle: 'Menggabungkan Kotak Arsir',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Menggabungkan kotak arsir mempermudah visualisasi penjumlahan. Bagian yang diarsir digabung dalam satu tempat yang sama.',
        keyPoints: [
          'Arsir 1 kotak dari 4 kotak (1/4).',
          'Arsir 2 kotak dari 4 kotak (2/4).',
          'Jika digabung, menjadi 3 kotak diarsir dari 4 kotak (3/4).'
        ],
        example: {
          soal: 'Gambarkan penggabungan pecahan 1/3 + 1/3!',
          penyelesaian: '🟥⬜⬜ + 🟥⬜⬜ = 🟥🟥⬜ (bernilai 2/3 bagian).'
        },
        rakaHint: 'Gambar membantu memvalidasi bahwa hanya jumlah bagian arsir yang bertambah! 🖼️',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '➖',
        title: 'Pengurangan Pecahan Penyebut Sama',
        subtitle: 'Mengurangi Sisa Kue',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Mengurangkan pecahan berpenyebut sama dikerjakan dengan cara mengurangkan angka pembilangnya saja, sementara penyebutnya tetap sama.',
        keyPoints: [
          'Rumus: a/c - b/c = (a - b)/c.',
          'Penyebut tidak ikut dikurangi.',
          'Contoh: 5/6 - 2/6 = 3/6.'
        ],
        example: {
          soal: 'Ibu memiliki kue sebesar 7/10 bagian. Diberikan kepada tetangga 3/10 bagian. Berapa sisa kue Ibu?',
          penyelesaian: 'Sisa kue = 7/10 - 3/10 = (7-3)/10 = 4/10 bagian.'
        },
        rakaHint: 'Pastikan pembilang pertama lebih besar dari pembilang kedua! ➖',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '✂️',
        title: 'Menyederhanakan Hasil Operasi',
        subtitle: 'Mengurangi Angka Hasil Akhir',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Setelah melakukan penjumlahan atau pengurangan, hasil pecahan seringkali masih bisa disederhanakan agar angkanya menjadi lebih kecil dan rapi.',
        keyPoints: [
          'Periksa apakah pembilang dan penyebut hasil memiliki pembagi yang sama.',
          'Bagi pembilang dan penyebut dengan angka tersebut.',
          'Contoh: hasil 4/10 disederhanakan (bagi 2) menjadi 2/5.'
        ],
        example: {
          soal: 'Kurangkan pecahan 9/12 - 3/12 dan sederhanakan hasilnya!',
          penyelesaian: 'Hasil pengurangan = 6/12. Sederhanakan (bagi 6): (6÷6)/(12÷6) = 1/2.'
        },
        rakaHint: 'Selalu berikan bentuk pecahan paling sederhana untuk jawaban akhirmu! ✂️',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '➕',
        title: 'Penjumlahan Pecahan Campuran',
        subtitle: 'Penyebut Sama',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Menjumlahkan pecahan campuran berpenyebut sama dilakukan dengan menjumlahkan bagian bilangan bulat dengan bulat, dan bagian pecahan dengan pecahan.',
        keyPoints: [
          'Kelompokkan bilangan bulat (di depan) dan jumlahkan.',
          'Jumlahkan pembilang bagian pecahan, penyebut tetap.',
          'Gabungkan kembali hasilnya.'
        ],
        example: {
          soal: 'Hitung hasil dari 1 2/5 + 2 1/5!',
          penyelesaian: 'Bulat: 1 + 2 = 3. Pecahan: 2/5 + 1/5 = 3/5. Hasil gabungan = 3 3/5.'
        },
        rakaHint: 'Sederhana dan cepat! Pisahkan bulat dengan pecahan agar tidak bingung! ➕',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '➖',
        title: 'Pengurangan Pecahan Campuran',
        subtitle: 'Penyebut Sama',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Mengurangkan pecahan campuran berpenyebut sama dikerjakan dengan mengurangkan bagian bulat dengan bulat, dan bagian pecahan dengan pecahan.',
        keyPoints: [
          'Kurangkan bilangan bulat di depan.',
          'Kurangkan pembilang bagian pecahan.',
          'Jika pecahan pertama lebih kecil, pinjam 1 dari bilangan bulat di depannya.'
        ],
        example: {
          soal: 'Hitung hasil dari 3 4/7 - 1 2/7!',
          penyelesaian: 'Bulat: 3 - 1 = 2. Pecahan: 4/7 - 2/7 = 2/7. Hasil gabungan = 2 2/7.'
        },
        rakaHint: 'Hati-hati jika pecahan pertama lebih kecil, pinjamlah dari bagian bulat! ➖',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '📝',
        title: 'Soal Cerita Penjumlahan Pecahan',
        subtitle: 'Aplikasi Kasus Lapangan',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Dalam tugas investigasi, kita sering menjumlahkan bagian logistik atau bahan makanan di pasar terapung untuk menghitung total pasokan.',
        keyPoints: [
          'Temukan kata kunci penggabungan (membeli lagi, mengumpulkan, digabung).',
          'Tuliskan model matematikanya.',
          'Hitung dan tuliskan kesimpulan jawabannya.'
        ],
        example: {
          soal: 'Detektif Sena membeli 3/10 kg gula Jawa dan Rara membeli 4/10 kg. Berapa total gula Jawa mereka?',
          penyelesaian: 'Total gula = 3/10 + 4/10 = 7/10 kg.'
        },
        rakaHint: 'Identifikasi angka-angka pecahan dari cerita dengan teliti! 📝',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '📝',
        title: 'Soal Cerita Pengurangan Pecahan',
        subtitle: 'Aplikasi Sisa Logistik',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Detektif seringkali harus menghitung sisa bahan makanan setelah dikonsumsi atau disalurkan kepada warga desa.',
        keyPoints: [
          'Temukan kata kunci pengurangan (diberikan, dimakan, sisa, selisih).',
          'Tuliskan model matematikanya.',
          'Hitung sisa dengan teliti.'
        ],
        example: {
          soal: 'Ada persediaan beras 9/10 karung di gudang. Sebanyak 3/10 karung disalurkan ke posko. Berapa sisa beras?',
          penyelesaian: 'Sisa beras = 9/10 - 3/10 = 6/10 karung (disederhanakan menjadi 3/5 karung).'
        },
        rakaHint: 'Sisa logistik yang akurat mencerminkan kesuksesan misi bantuan sosial! 📝',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '💡',
        title: 'Tips & Trik Hitung Pecahan',
        subtitle: 'Trik Cepat Operasi Pecahan',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Ada beberapa trik untuk mempercepat hitungan pecahan di lapangan agar menghemat waktu penyidikan kasus.',
        keyPoints: [
          'Selalu periksa penyebutnya terlebih dahulu sebelum menghitung.',
          'Jika hasilnya berupa pecahan pembilang > penyebut, langsung ubah ke campuran.',
          'Gunakan pembagian FPB untuk menyederhanakan pecahan ke bentuk terkecil.'
        ],
        example: {
          soal: 'Sederhanakan hasil dari 8/12 + 2/12!',
          penyelesaian: 'Hasil = 10/12. FPB dari 10 dan 12 adalah 2. Sederhanakan: 10/12 ÷ 2/2 = 5/6.'
        },
        rakaHint: 'Latihan yang tekun membuat insting matematikamu makin tajam! ⚡',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Kasus Operasi Pecahan Pasar Terapung',
        subtitle: 'Kasus Selesai',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Selamat! Kamu telah menguasai seluruh konsep pecahan di Bab 2. Kemampuan menjumlahkan dan mengurangkan pecahan dengan penyebut sama ini adalah kunci memecahkan teka-teki pasar terapung.',
        keyPoints: [
          'Penyebut sama tidak boleh diubah saat dijumlah/dikurang.',
          'Selalu teliti membedakan cerita pertambahan dengan pengurangan.',
          'Sederhanakan pecahan agar mudah dibaca oleh warga desa.'
        ],
        example: {
          soal: 'Paman membagikan 5/8 bagian kue ke anak A dan 2/8 ke anak B. Berapa sisa kue Paman?',
          penyelesaian: 'Kue dibagikan = 5/8 + 2/8 = 7/8 bagian. Sisa kue = 1 (8/8) - 7/8 = 1/8 bagian.'
        },
        rakaHint: 'Kini kamu siap menyelidiki TKP 2 di Pasar Terapung Kalimantan! Selamat berjuang! 🏆',
        svgType: 'variable'
      }
    ]
  },
  "c4-3": {
    "pertemuan-1": [
      {
        page: 1,
        emoji: '📐',
        title: 'Mengenal Segi Banyak',
        subtitle: 'Konsep Bangun Datar Tertutup',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Selamat datang di Bab Bangun Datar! Segi banyak adalah bangun datar tertutup yang seluruh sisinya dibatasi oleh ruas garis lurus.',
        keyPoints: [
          'Harus merupakan bangun tertutup (tidak ada ujung garis yang terbuka).',
          'Semua sisinya harus berupa garis lurus (bukan melengkung).',
          'Jumlah sisi sama dengan jumlah sudut yang dimilikinya.'
        ],
        example: {
          soal: 'Apakah sebuah segitiga merupakan segi banyak?',
          penyelesaian: 'Ya, karena segitiga adalah bangun datar tertutup yang dibatasi oleh tiga garis lurus.'
        },
        rakaHint: 'Periksa apakah garisnya lurus dan tertutup rapat tanpa celah! 📐',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '⭕',
        title: 'Contoh Bukan Segi Banyak',
        subtitle: 'Bangun Datar Garis Lengkung',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Banyak bangun datar di sekitar kita yang bukan merupakan segi banyak. Biasanya dibatasi oleh garis melengkung atau bangunnya tidak tertutup.',
        keyPoints: [
          'Lingkaran dan oval: bukan segi banyak karena dibatasi garis melengkung.',
          'Bangun setengah lingkaran: bukan segi banyak karena memiliki garis lengkung.',
          'Sudut terbuka: bukan segi banyak karena tidak tertutup rapat.'
        ],
        example: {
          soal: 'Mengapa lingkaran bukan termasuk segi banyak?',
          penyelesaian: 'Karena sisi lingkaran berupa garis lengkung, bukan garis lurus.'
        },
        rakaHint: 'Pastikan tidak ada garis melengkung pada bangun segi banyak! ⭕',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📐',
        title: 'Jenis Segi Banyak',
        subtitle: 'Beraturan vs Tidak Beraturan',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Segi banyak dibagi menjadi dua jenis utama berdasarkan panjang sisi dan besar sudutnya, yaitu Segi Banyak Beraturan dan Segi Banyak Tidak Beraturan.',
        keyPoints: [
          'Segi Banyak Beraturan: semua sisi sama panjang dan sudut sama besar.',
          'Segi Banyak Tidak Beraturan: panjang sisi atau besar sudutnya berbeda.',
          'Keduanya memiliki jumlah sisi dan sudut yang sama.'
        ],
        example: {
          soal: 'Sebutkan 2 jenis bangun segi banyak yang kamu ketahui!',
          penyelesaian: 'Segi banyak beraturan dan segi banyak tidak beraturan.'
        },
        rakaHint: 'Detektif harus cermat mengukur panjang sisi untuk membedakan keduanya! 📐',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '⭐',
        title: 'Segi Banyak Beraturan',
        subtitle: 'Sisi Sama Sudut Sama',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Segi banyak beraturan memiliki bentuk yang sangat simetris dan rapi. Semua sisinya memiliki panjang yang persis sama, begitu pula dengan sudut-sudutnya.',
        keyPoints: [
          'Contoh: Segitiga sama sisi, Persegi, Pentagon beraturan (segi lima sama sisi).',
          'Hexagon beraturan (segi enam sama sisi) dan Octagon beraturan (segi delapan sama sisi).',
          'Bentuknya seimbang di semua arah.'
        ],
        example: {
          soal: 'Mengapa segitiga sama sisi disebut segi banyak beraturan?',
          penyelesaian: 'Karena ketiga sisinya memiliki panjang yang sama dan ketiga sudutnya sama besar (masing-masing 60°).'
        },
        rakaHint: 'Persegi adalah contoh segi banyak beraturan dengan empat sisi! ⭐',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📐',
        title: 'Segi Banyak Tidak Beraturan',
        subtitle: 'Sisi atau Sudut Berbeda',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Segi banyak tidak beraturan memiliki bentuk yang tidak simetris secara merata. Panjang sisinya atau ukuran sudut di dalamnya ada yang berbeda.',
        keyPoints: [
          'Contoh: Persegi panjang, Segitiga siku-siku, Segitiga sama kaki, Layang-layang.',
          'Trapesium dan Jajar Genjang juga merupakan segi banyak tidak beraturan.',
          'Sudutnya bisa saja sama besar (seperti persegi panjang 90°), namun panjang sisinya berbeda.'
        ],
        example: {
          soal: 'Mengapa persegi panjang termasuk segi banyak tidak beraturan?',
          penyelesaian: 'Karena meskipun keempat sudutnya sama besar (90°), panjang sisinya berbeda (panjang tidak sama dengan lebar).'
        },
        rakaHint: 'Satu saja sisi yang panjangnya berbeda dari sisi lain membuat bangun itu tidak beraturan! 📐',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '🔺',
        title: 'Menganalisis Segitiga',
        subtitle: 'Bangun Sisi Tiga',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Segitiga memiliki 3 sisi dan 3 sudut. Kita harus cermat menggolongkan segitiga ke dalam segi banyak beraturan atau tidak beraturan.',
        keyPoints: [
          'Segitiga sama sisi: segi banyak beraturan (sisi sama, sudut sama 60°).',
          'Segitiga sama kaki: tidak beraturan (hanya 2 sisi yang sama panjang).',
          'Segitiga siku-siku dan sembarang: tidak beraturan (sisi & sudut berbeda).'
        ],
        example: {
          soal: 'Segitiga dengan sisi 5 cm, 5 cm, dan 8 cm termasuk segi banyak apa?',
          penyelesaian: 'Segitiga sama kaki, sehingga termasuk segi banyak tidak beraturan.'
        },
        rakaHint: 'Fokus pada panjang ketiga sisinya untuk mengidentifikasi jenis segitiga! 📐',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🟩',
        title: 'Menganalisis Segi Empat',
        subtitle: 'Bangun Sisi Empat',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Bangun datar segi empat memiliki 4 sisi dan 4 sudut. Ada banyak variasi segi empat di sekitar kita yang harus kita analisis.',
        keyPoints: [
          'Persegi (bujur sangkar): beraturan (4 sisi sama, 4 sudut siku-siku).',
          'Persegi panjang: tidak beraturan (sisi berbeda panjang).',
          'Belah ketupat: tidak beraturan (sudut tidak sama besar, ada lancip dan tumpul).'
        ],
        example: {
          soal: 'Apakah belah ketupat termasuk segi banyak beraturan?',
          penyelesaian: 'Bukan, belah ketupat tidak beraturan karena meskipun sisinya sama panjang, sudut-sudutnya tidak sama besar.'
        },
        rakaHint: 'Ingat! Kedua syarat (sisi sama DAN sudut sama) harus terpenuhi untuk beraturan! 🟩',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '🪁',
        title: 'Menganalisis Bangun Datar Lain',
        subtitle: 'Layang-layang & Trapesium',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Layang-layang dan trapesium adalah contoh segi empat tidak beraturan yang sering kita temukan pada bentuk hiasan atau atap rumah.',
        keyPoints: [
          'Layang-layang memiliki dua pasang sisi sama panjang, sudut berbeda.',
          'Trapesium memiliki sepasang sisi sejajar yang panjangnya berbeda.',
          'Semua bangun ini memiliki jumlah sudut luar/dalam yang bervariasi.'
        ],
        example: {
          soal: 'Sebutkan sifat sisi sejajar pada trapesium!',
          penyelesaian: 'Memiliki sepasang sisi yang sejajar namun tidak sama panjang.'
        },
        rakaHint: 'Bangun-bangun ini termasuk segi banyak tidak beraturan karena asimetris! 🪁',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🛠️',
        title: 'Cara Mengukur Segi Banyak',
        subtitle: 'Alat Detektif Penggaris & Busur',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Detektif menggunakan penggaris untuk mengukur panjang sisi, dan busur derajat untuk mengukur besar sudut guna membuktikan jenis segi banyak.',
        keyPoints: [
          'Gunakan penggaris milimeter untuk akurasi panjang sisi.',
          'Gunakan busur derajat untuk memastikan sudut siku-siku (90°) atau sama besar.',
          'Catat hasil pengukuran pada buku kasus.'
        ],
        example: {
          soal: 'Jika hasil pengukuran bangun bersisi 5 menunjukkan semua sisi 4 cm dan sudut 108°, bangun apa itu?',
          penyelesaian: 'Segi lima (pentagon) beraturan.'
        },
        rakaHint: 'Keakuratan alat ukur sangat menentukan hasil analisis forensik bangun datar! 🛠️',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Evaluasi Segi Banyak',
        subtitle: 'Babak Pertama Geometri Selesai',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Hebat! Kamu telah menuntaskan pemahaman tentang segi banyak beraturan dan tidak beraturan. Ini adalah fondasi penting untuk menghitung keliling dan luas bangun datar.',
        keyPoints: [
          'Segi banyak harus tertutup dan dibatasi garis lurus.',
          'Beraturan jika semua sisi sama panjang dan sudut sama besar.',
          'Tidak beraturan jika ada sisi/sudut yang berbeda ukuran.'
        ],
        example: {
          soal: 'Tentukan jenis segi banyak dari gambar bintang beraturan!',
          penyelesaian: 'Bintang beraturan termasuk segi banyak beraturan (segi-10).'
        },
        rakaHint: 'Sekarang, mari bersiap untuk menghitung panjang keliling pagar pembatas bangun datar! 🏆',
        svgType: 'variable'
      }
    ],
    "pertemuan-2": [
      {
        page: 1,
        emoji: '📏',
        title: 'Konsep Dasar Keliling',
        subtitle: 'Mengukur Garis Batas Luar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Keliling bangun datar adalah jumlah panjang seluruh sisi luar yang membatasi bangun tersebut. Bayangkan kamu sedang berjalan mengitari pagar sebuah lapangan.',
        keyPoints: [
          'Keliling hanya menjumlahkan panjang sisi-sisi bagian terluar.',
          'Sisi bagian dalam (jika ada sekat) tidak ikut dihitung.',
          'Satuan keliling menggunakan satuan panjang biasa (cm, m).'
        ],
        example: {
          soal: 'Sebuah taman berbentuk segitiga memiliki panjang sisi 10 m, 12 m, dan 15 m. Berapa keliling taman tersebut?',
          penyelesaian: 'Keliling = 10 + 12 + 15 = 37 meter.'
        },
        rakaHint: 'Bayangkan kamu sedang memasang pita pembatas di sekeliling bangun datar! 📏',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '🟩',
        title: 'Keliling Persegi',
        subtitle: 'Menjumlahkan 4 Sisi Sama',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Persegi memiliki 4 sisi yang panjangnya persis sama. Kelilingnya dapat dihitung dengan menjumlahkan keempat sisi tersebut atau mengalikannya dengan 4.',
        keyPoints: [
          'Rumus: Keliling Persegi = sisi + sisi + sisi + sisi.',
          'Rumus cepat: Keliling = 4 × sisi (atau K = 4s).',
          'Sisi persegi sering disimbolkan dengan huruf s.'
        ],
        example: {
          soal: 'Sebuah bingkai foto berbentuk persegi memiliki panjang sisi 12 cm. Berapa keliling bingkai tersebut?',
          penyelesaian: 'Keliling = 4 × 12 cm = 48 cm.'
        },
        rakaHint: 'Cukup kalikan panjang satu sisi dengan empat karena semua sisinya kembar! 🟩',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📏',
        title: 'Mencari Sisi dari Keliling Persegi',
        subtitle: 'Operasi Kebalikan',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Jika keliling persegi sudah diketahui dan kita ingin mencari panjang sisinya, kita melakukan operasi kebalikan yaitu membagi keliling dengan 4.',
        keyPoints: [
          'Rumus: Sisi Persegi = Keliling ÷ 4 (atau s = K/4).',
          'Pembagian harus menghasilkan angka yang sama untuk keempat sisi.'
        ],
        example: {
          soal: 'Sebuah meja persegi memiliki keliling 200 cm. Berapa panjang sisi meja tersebut?',
          penyelesaian: 'Sisi = 200 cm ÷ 4 = 50 cm.'
        },
        rakaHint: 'Pembagian dengan 4 mengembalikan nilai satu sisi persegi asal! 📏',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: ' Skate',
        title: 'Keliling Persegi Panjang',
        subtitle: 'Pasangan Panjang dan Lebar',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Persegi panjang memiliki dua sisi panjang (p) yang sejajar sama besar, dan dua sisi lebar (l) yang sejajar sama besar. Kelilingnya adalah jumlah seluruh sisi tersebut.',
        keyPoints: [
          'Rumus: Keliling = p + l + p + l = 2p + 2l.',
          'Rumus cepat: Keliling = 2 × (panjang + lebar) atau K = 2 × (p + l).',
          'Selalu jumlahkan panjang dan lebar terlebih dahulu sebelum dikali 2.'
        ],
        example: {
          soal: 'Sebuah lapangan memiliki panjang 20 m dan lebar 10 m. Berapa keliling lapangan?',
          penyelesaian: 'Keliling = 2 × (20 + 10) = 2 × 30 = 60 meter.'
        },
        rakaHint: 'Kurung pada rumus menandakan panjang + lebar harus dihitung paling awal! 🛹',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📏',
        title: 'Mencari Panjang/Lebar dari Keliling',
        subtitle: 'Kebalikan Keliling Persegi Panjang',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Jika keliling dan salah satu sisi (panjang atau lebar) diketahui, kita bisa mencari panjang sisi lainnya menggunakan pembagian dan pengurangan.',
        keyPoints: [
          'Bagi keliling dengan 2 terlebih dahulu (K ÷ 2).',
          'Kurangi hasilnya dengan sisi yang diketahui.',
          'Rumus: p = (K÷2) - l, atau l = (K÷2) - p.'
        ],
        example: {
          soal: 'Keliling persegi panjang adalah 50 cm. Jika lebarnya 10 cm, berapa panjangnya?',
          penyelesaian: 'Setengah keliling = 50 ÷ 2 = 25 cm. Panjang = 25 - 10 = 15 cm.'
        },
        rakaHint: 'Bagi dua kelilingnya dulu agar kamu mendapatkan nilai satu pasang (p+l)! 📏',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '📐',
        title: 'Keliling Segitiga',
        subtitle: 'Menjumlahkan 3 Sisi Batas',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Segitiga memiliki 3 sisi. Keliling segitiga dihitung dengan menjumlahkan panjang dari ketiga sisi tersebut secara lurus.',
        keyPoints: [
          'Rumus: Keliling Segitiga = sisi A + sisi B + sisi C (atau K = s1 + s2 + s3).',
          'Berlaku untuk semua jenis segitiga (sama sisi, sama kaki, siku-siku, sembarang).'
        ],
        example: {
          soal: 'Sebuah segitiga memiliki sisi sepanjang 6 cm, 8 cm, dan 10 cm. Berapa kelilingnya?',
          penyelesaian: 'Keliling = 6 + 8 + 10 = 24 cm.'
        },
        rakaHint: 'Semua 3 sisi wajib dijumlahkan, jangan lewatkan satu sisi pun! 📐',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🔺',
        title: 'Keliling Segitiga Sama Sisi',
        subtitle: 'Tiga Sisi Kembar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Segitiga sama sisi memiliki 3 sisi yang panjangnya persis sama. Kita bisa menggunakan perkalian dengan 3 untuk mempercepat hitungan kelilingnya.',
        keyPoints: [
          'Rumus cepat: Keliling = 3 × sisi (atau K = 3s).',
          'Jika keliling diketahui, mencari sisi: Sisi = Keliling ÷ 3.'
        ],
        example: {
          soal: 'Sebuah rambu lalu lintas segitiga sama sisi memiliki sisi 30 cm. Berapa kelilingnya?',
          penyelesaian: 'Keliling = 3 × 30 cm = 90 cm.'
        },
        rakaHint: 'Cukup kalikan panjang satu sisinya dengan tiga karena ketiga sisinya identik! 🔺',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '📐',
        title: 'Keliling Segitiga Sama Kaki',
        subtitle: 'Dua Sisi Kembar',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Segitiga sama kaki memiliki 2 sisi kaki yang sama panjang dan 1 sisi alas yang panjangnya berbeda. Perhatikan penamaan sisinya.',
        keyPoints: [
          'Rumus: Keliling = alas + (2 × kaki).',
          'Pastikan kamu melipatgandakan panjang kaki, bukan alas.'
        ],
        example: {
          soal: 'Segitiga sama kaki memiliki alas 10 cm dan panjang kaki 12 cm. Berapa kelilingnya?',
          penyelesaian: 'Keliling = 10 + (2 × 12) = 10 + 24 = 34 cm.'
        },
        rakaHint: 'Ingat! Ada dua kaki yang sama panjang pada segitiga sama kaki! 📐',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '🕵️',
        title: 'Aplikasi Keliling di TKP Misi 3',
        subtitle: 'Mengukur Garis Pembatas Kasus',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Menghitung keliling sangat penting saat detektif memasang pita pembatas TKP atau mengukur panjang pagar tanah tersangka.',
        keyPoints: [
          'Identifikasi jenis bangun datar dari batas tanah.',
          'Gunakan rumus keliling yang sesuai untuk menghitung kebutuhan pita.',
          'Catat hasil perhitungan dengan presisi.'
        ],
        example: {
          soal: 'Sena ingin memasang pita garis polisi di sekeliling gudang persegi panjang berukuran 8 m × 6 m. Berapa meter pita yang dibutuhkan?',
          penyelesaian: 'Pita dibutuhkan = Keliling = 2 × (8 + 6) = 2 × 14 = 28 meter.'
        },
        rakaHint: 'Hitunglah keliling dengan cermat agar pita pembatasmu tidak kekurangan di lapangan! 🕵️',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Evaluasi Keliling',
        subtitle: 'Pertemuan 2 Selesai',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Luar biasa! Kamu telah menguasai seluruh perhitungan keliling persegi, persegi panjang, dan segitiga. Satu langkah terakhir adalah mengukur luas daerah di dalam bangun datar!',
        keyPoints: [
          'Keliling persegi: K = 4s.',
          'Keliling persegi panjang: K = 2(p+l).',
          'Keliling segitiga: K = a+b+c.'
        ],
        example: {
          soal: 'Sebuah persegi memiliki keliling 36 cm, berapakah panjang sisinya?',
          penyelesaian: 'Sisi = 36 ÷ 4 = 9 cm.'
        },
        rakaHint: 'Mari bersiap untuk mempelajari rumus luas bangun datar pada pertemuan ketiga! 🏆',
        svgType: 'variable'
      }
    ],
    "pertemuan-3": [
      {
        page: 1,
        emoji: '🟩',
        title: 'Konsep Dasar Luas',
        subtitle: 'Mengukur Isi Bidang Datar',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Luas bangun datar adalah ukuran luas daerah yang tertutupi oleh bangun datar tersebut. Bayangkan seberapa banyak ubin persegi kecil yang dibutuhkan untuk menutupi lantai kamar.',
        keyPoints: [
          'Luas mengukur bagian dalam bangun datar.',
          'Satuan luas menggunakan kuadrat/persegi (seperti cm², m²).',
          'Perbedaan: Keliling adalah panjang garis luar, Luas adalah isi bidang.'
        ],
        example: {
          soal: 'Sebutkan perbedaan mendasar antara keliling dan luas!',
          penyelesaian: 'Keliling mengukur garis luar (panjang), sedangkan Luas mengukur daerah di dalam (permukaan).'
        },
        rakaHint: 'Luas dihitung dengan perkalian dimensi panjang dan lebar bidang! 🟩',
        svgType: 'intro'
      },
      {
        page: 2,
        emoji: '🟩',
        title: 'Luas Persegi',
        subtitle: 'Mengalikan Sisi dengan Sisi',
        color: '#2196F3',
        bgColor: '#eff6ff',
        content: 'Persegi memiliki panjang dan lebar yang sama, yaitu sisi (s). Luas persegi dihitung dengan mengalikan panjang sisi dengan sisi itu sendiri.',
        keyPoints: [
          'Rumus: Luas Persegi = sisi × sisi (atau L = s²).',
          'Satuan luas ditulis dengan angka 2 kecil di atas (contoh: cm²).'
        ],
        example: {
          soal: 'Sebuah ubin berbentuk persegi memiliki panjang sisi 25 cm. Berapa luas ubin tersebut?',
          penyelesaian: 'Luas = 25 cm × 25 cm = 625 cm².'
        },
        rakaHint: 'Ingat! Hasil akhir luas harus menggunakan satuan kuadrat seperti cm²! 🟩',
        svgType: 'variable'
      },
      {
        page: 3,
        emoji: '📏',
        title: 'Mencari Sisi dari Luas Persegi',
        subtitle: 'Konsep Akar Kuadrat',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Jika luas persegi sudah diketahui dan kita ingin mencari panjang sisinya, kita harus mencari angka yang jika dikalikan dirinya sendiri menghasilkan luas tersebut (akar kuadrat).',
        keyPoints: [
          'Rumus: Sisi = √Luas.',
          'Contoh: jika Luas = 9 cm², maka sisi = 3 cm (karena 3 × 3 = 9).'
        ],
        example: {
          soal: 'Sebuah kertas persegi memiliki luas 64 cm². Berapa panjang sisi kertas?',
          penyelesaian: 'Sisi = √64 = 8 cm (karena 8 × 8 = 64).'
        },
        rakaHint: 'Hafalkan perkalian angka kembar (1×1, 2×2, dst) untuk mempercepat pencarian sisi! 💡',
        svgType: 'equation'
      },
      {
        page: 4,
        emoji: '🖼️',
        title: 'Luas Persegi Panjang',
        subtitle: 'Panjang Dikali Lebar',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Luas persegi panjang dihitung dengan mengalikan sisi panjang (p) dengan sisi lebarnya (l). Ini adalah dasar pengukuran luas tanah tersangka.',
        keyPoints: [
          'Rumus: Luas Persegi Panjang = panjang × lebar (atau L = p × l).',
          'Pastikan satuan panjang dan lebar sudah sama sebelum dikalikan.'
        ],
        example: {
          soal: 'Sebuah meja memiliki panjang 150 cm dan lebar 80 cm. Berapa luas meja?',
          penyelesaian: 'Luas = 150 cm × 80 cm = 12.000 cm².'
        },
        rakaHint: 'Sederhana dan ampuh! Cukup kalikan kedua ukuran sisinya! 🖼️',
        svgType: 'addition'
      },
      {
        page: 5,
        emoji: '📏',
        title: 'Mencari Panjang/Lebar dari Luas',
        subtitle: 'Pembagian Dimensi Luas',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Jika luas dan salah satu dimensi (panjang atau lebar) diketahui, kita bisa mencari dimensi lainnya menggunakan operasi pembagian.',
        keyPoints: [
          'Mencari panjang: Panjang = Luas ÷ Lebar (p = L/l).',
          'Mencari lebar: Lebar = Luas ÷ Panjang (l = L/p).'
        ],
        example: {
          soal: 'Sebuah kebun kelapa memiliki luas 300 m² dengan panjang 20 m. Berapa lebar kebun?',
          penyelesaian: 'Lebar kebun = 300 m² ÷ 20 m = 15 meter.'
        },
        rakaHint: 'Pembagian luas dengan salah satu sisi mengembalikan nilai sisi lainnya! 📏',
        svgType: 'intro'
      },
      {
        page: 6,
        emoji: '🔺',
        title: 'Luas Segitiga',
        subtitle: 'Setengah Alas Kali Tinggi',
        color: '#00BCD4',
        bgColor: '#e0f7fa',
        content: 'Segitiga dibentuk dari setengah bagian persegi panjang. Oleh karena itu, luas segitiga adalah setengah dari hasil perkalian alas (a) dengan tingginya (t).',
        keyPoints: [
          'Rumus: Luas Segitiga = 1/2 × alas × tinggi (atau L = (a × t) / 2).',
          'Alas (a) adalah sisi bagian bawah, Tinggi (t) adalah garis tegak lurus dari alas ke puncak.'
        ],
        example: {
          soal: 'Sebuah segitiga memiliki alas 12 cm dan tinggi 8 cm. Berapa luas segitiga tersebut?',
          penyelesaian: 'Luas = 1/2 × 12 cm × 8 cm = 6 × 8 = 48 cm².'
        },
        rakaHint: 'Bagi dua terlebih dahulu angka genap (alas atau tinggi) agar hitungan perkalianmu lebih mudah! 🔺',
        svgType: 'variable'
      },
      {
        page: 7,
        emoji: '🔺',
        title: 'Mendeteksi Alas & Tinggi Segitiga',
        subtitle: 'Ketelitian Identifikasi Sisi',
        color: '#4CAF50',
        bgColor: '#f0fdf4',
        content: 'Detektif harus jeli menentukan mana yang merupakan alas dan tinggi segitiga. Tinggi segitiga selalu membentuk sudut siku-siku (90°) dengan alasnya.',
        keyPoints: [
          'Pada segitiga siku-siku, alas dan tinggi adalah dua sisi yang saling tegak lurus.',
          'Sisi miring segitiga siku-siku JANGAN digunakan untuk menghitung luas.',
          'Pada segitiga sembarang, tinggi biasanya digambarkan sebagai garis putus-putus tegak.'
        ],
        example: {
          soal: 'Segitiga siku-siku memiliki sisi 6 cm, 8 cm, dan sisi miring 10 cm. Hitung luasnya!',
          penyelesaian: 'Alas = 6 cm, Tinggi = 8 cm. Luas = 1/2 × 6 × 8 = 24 cm². (Sisi miring 10 cm diabaikan).'
        },
        rakaHint: 'Sisi miring hanya digunakan untuk menghitung keliling, abaikan saat menghitung luas! 🕵️',
        svgType: 'equation'
      },
      {
        page: 8,
        emoji: '📝',
        title: 'Soal Cerita Luas Bangun Datar',
        subtitle: 'Aplikasi Kasus Kehutanan',
        color: '#FF9800',
        bgColor: '#fff7ed',
        content: 'Di lapangan, detektif seringkali menghitung luas lahan hutan lindung yang ditebang secara liar oleh oknum tidak bertanggung jawab.',
        keyPoints: [
          'Pahami bentuk lahan dari cerita (persegi, persegi panjang, segitiga).',
          'Gunakan rumus luas yang sesuai.',
          'Tuliskan kesimpulan luas dengan satuan persegi (m²) yang tepat.'
        ],
        example: {
          soal: 'Tersangka menebang hutan berbentuk persegi panjang dengan ukuran 50 m × 30 m. Berapa luas area yang rusak?',
          penyelesaian: 'Luas area rusak = 50 m × 30 m = 1.500 m².'
        },
        rakaHint: 'Menyajikan luas kerusakan hutan secara tepat memperkuat bukti kejahatan lingkungan! 🌳',
        svgType: 'addition'
      },
      {
        page: 9,
        emoji: '💡',
        title: 'Tabel Ringkasan Rumus Luas',
        subtitle: 'Rangkuman Singkat Formula',
        color: '#E91E63',
        bgColor: '#fdf2f8',
        content: 'Berikut adalah kartu ringkasan rumus luas bangun datar yang harus disimpan di saku detektif untuk referensi cepat di lapangan.',
        keyPoints: [
          'Luas Persegi: L = s × s.',
          'Luas Persegi Panjang: L = p × l.',
          'Luas Segitiga: L = 1/2 × a × t.'
        ],
        example: {
          soal: 'Sebutkan rumus luas persegi panjang dan segitiga!',
          penyelesaian: 'Persegi Panjang: L = p × l. Segitiga: L = 1/2 × a × t.'
        },
        rakaHint: 'Simpan tabel ini baik-baik dalam memori penyelidikanmu! 🧠',
        svgType: 'intro'
      },
      {
        page: 10,
        emoji: '🏆',
        title: 'Kasus Luas Tanah Jayawijaya & Raja Ampat',
        subtitle: 'Babak Geometri Selesai',
        color: '#9C27B0',
        bgColor: '#fdf4ff',
        content: 'Luar biasa! Kamu telah menguasai seluruh konsep keliling dan luas bangun datar di Bab 3. Sekarang kamu siap menggunakannya untuk menuntaskan penyelidikan di TKP 3.',
        keyPoints: [
          'Luas mengukur isi daerah, keliling mengukur garis tepi.',
          'Ketelitian mendeteksi alas dan tinggi segitiga mencegah kesalahan hitung.',
          'Kuasai perkalian dan pembagian untuk memecahkan kasus geometri.'
        ],
        example: {
          soal: 'Sebuah taman segitiga memiliki alas 20 m dan tinggi 15 m. Hitung luas taman!',
          penyelesaian: 'Luas = 1/2 × 20 × 15 = 10 × 15 = 150 m².'
        },
        rakaHint: 'Selamat! Kamu telah menyelesaikan seluruh materi Kelas 4! Sekarang tumpas semua kejahatan matematika di luar sana! 🕵️🏆',
        svgType: 'variable'
      }
    ]
  }
};
