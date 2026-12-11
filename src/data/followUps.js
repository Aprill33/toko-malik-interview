/**
 * Dynamic Follow-Up Questions Tree for Toko Malik Interview Guide
 * Mapped by Parent Question ID (1..78) across all 8 Categories (A..H).
 *
 * Each branch entry has:
 * - when: string[] | 'ANY_ANSWER' (matches parent's selectedOption, or triggers whenever text answer is filled)
 * - label: human-readable branch name
 * - items: array of Level-1 follow-up questions:
 *   - id: unique string ID (linked to parent question)
 *   - level: 1 ('Pertanyaan Lanjutan') | 2 ('Pertanyaan Pendalaman')
 *   - question: polite, natural Indonesian interview question
 *   - inputType: 'yes_no' | 'choice' | 'choice_other' | 'text' | 'number' | 'duration'
 *   - options?: string[]
 *   - placeholder?: string
 *   - prefix?: string (e.g. 'Rp')
 *   - suffix?: string (e.g. 'pcs', 'pemasok')
 *   - allowNA?: boolean (shows "Tidak relevan" / "Tidak tahu" quick chips)
 *   - deeper?: optional array of Level-2 branching items triggered by this follow-up's answer!
 *     - when: string[]
 *     - items: Level-2 questions
 */

export const FOLLOW_UP_TREES = {
  // =========================================================================
  // KATEGORI A — PROSES PENGADAAN DAN PEMBELIAN BARANG (1–14)
  // =========================================================================
  1: [
    {
      when: ['Mengambil langsung ke pemasok'],
      label: 'Alur Ambil Sendiri ke Pemasok',
      items: [
        {
          id: 'q1_a1',
          level: 1,
          question: 'Kendaraan apa yang biasanya Mas Aris/Mba Novi pakai untuk mengambil stok barang?',
          inputType: 'choice_other',
          options: ['Motor pribadi', 'Mobil pribadi / pickup', 'Angkutan sewa / ojek barang'],
          allowNA: true,
        },
        {
          id: 'q1_a2',
          level: 1,
          question: 'Kira-kira berapa biaya bensin atau transportasi sekali berangkat ngulak?',
          inputType: 'number',
          prefix: 'Rp',
          placeholder: 'Contoh: 25000',
          allowNA: true,
        },
        {
          id: 'q1_a3',
          level: 1,
          question: 'Berapa lama rata-rata waktu perjalanan pulang-pergi saat mengambil barang?',
          inputType: 'duration',
          placeholder: 'Contoh: 1–2 jam',
          allowNA: true,
        },
        {
          id: 'q1_a4',
          level: 1,
          question: 'Apakah ada jam tertentu yang dipilih agar toko tetap terjaga saat Mas Aris/Mba Novi ngulak?',
          inputType: 'text',
          placeholder: 'Contoh: Pagi sebelum ramai, toko dijaga Mba Novi...',
        },
      ],
    },
    {
      when: ['Diantarkan oleh pemasok ke toko'],
      label: 'Alur Pengiriman oleh Pemasok',
      items: [
        {
          id: 'q1_b1',
          level: 1,
          question: 'Apakah pemasok mengenakan ongkos kirim atau gratis ongkir?',
          inputType: 'choice',
          options: ['Gratis ongkir tanpa syarat', 'Gratis jika mencapai minimal belanja', 'Ada ongkos kirim tersendiri'],
          allowNA: true,
          deeper: [
            {
              when: ['Gratis jika mencapai minimal belanja', 'Ada ongkos kirim tersendiri'],
              items: [
                {
                  id: 'q1_b1_d1',
                  level: 2,
                  question: 'Berapa kisaran ongkos kirim atau minimal belanja yang disyaratkan pemasok?',
                  inputType: 'number',
                  prefix: 'Rp',
                  placeholder: 'Contoh: 500000',
                  allowNA: true,
                },
              ],
            },
          ],
        },
        {
          id: 'q1_b2',
          level: 1,
          question: 'Bagaimana biasanya Mas Aris/Mba Novi memesan barang ke pemasok tersebut?',
          inputType: 'choice_other',
          options: ['Chat WhatsApp / telepon', 'Sales datang langsung ke toko', 'Aplikasi / katalog online'],
          allowNA: true,
        },
        {
          id: 'q1_b3',
          level: 1,
          question: 'Apakah jadwal pengirimannya sudah tetap di hari tertentu atau sesuai pesanan?',
          inputType: 'text',
          placeholder: 'Contoh: Sales datang tiap Selasa, barang dikirim Rabu...',
        },
      ],
    },
    {
      when: ['Kombinasi keduanya'],
      label: 'Kombinasi Ambil Sendiri & Diantar',
      items: [
        {
          id: 'q1_c1',
          level: 1,
          question: 'Barang jenis apa yang biasanya diambil sendiri dan mana yang diantarkan pemasok?',
          inputType: 'text',
          placeholder: 'Jelaskan pembagian jenis barangnya...',
        },
        {
          id: 'q1_c2',
          level: 1,
          question: 'Kondisi apa yang menentukan Mas Aris/Mba Novi memilih ambil sendiri dibanding minta diantar?',
          inputType: 'choice_other',
          options: ['Kebutuhan mendesak / harus cepat ada', 'Harga beli lebih murah jika ambil sendiri', 'Tidak mencapai minimal kirim pemasok'],
          allowNA: true,
        },
        {
          id: 'q1_c3',
          level: 1,
          question: 'Apakah ada perbedaan biaya atau harga modal antara ambil sendiri dan diantar pemasok?',
          inputType: 'text',
          placeholder: 'Jelaskan perbedaannya jika ada...',
          allowNA: true,
        },
      ],
    },
  ],

  2: [
    {
      when: 'ANY_ANSWER',
      label: 'Detail Lokasi Pembelian',
      items: [
        {
          id: 'q2_1',
          level: 1,
          question: 'Apakah lokasi pembelian tersebut satu tempat saja atau berpindah-pindah beberapa toko/pasar?',
          inputType: 'choice',
          options: ['Satu tempat / pasar grosir', 'Beberapa tempat berbeda'],
          allowNA: true,
        },
        {
          id: 'q2_2',
          level: 1,
          question: 'Apa pertimbangan utama memilih tempat kulakan tersebut?',
          inputType: 'choice_other',
          options: ['Harga lebih murah', 'Barang lebih lengkap', 'Jarak dekat dari Toko Malik', 'Sudah langganan lama'],
          allowNA: true,
        },
      ],
    },
  ],

  3: [
    {
      when: ['Setiap hari', '2–3 kali seminggu'],
      label: 'Frekuensi Ngulak Tinggi',
      items: [
        {
          id: 'q3_a1',
          level: 1,
          question: 'Barang apa saja yang paling sering membuat Mas Aris/Mba Novi harus belanja dalam seminggu?',
          inputType: 'text',
          placeholder: 'Sebutkan barang yang perputarannya cepat...',
        },
        {
          id: 'q3_a2',
          level: 1,
          question: 'Apakah frekuensi belanja yang sering ini terasa menyita waktu operasional toko?',
          inputType: 'choice',
          options: ['Ya, cukup menyita waktu', 'Masih bisa diatur', 'Tidak masalah'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Seminggu sekali', 'Tidak menentu'],
      label: 'Pola Waktu Ngulak',
      items: [
        {
          id: 'q3_b1',
          level: 1,
          question: 'Biasanya momen apa yang menjadi pemicu Mas Aris/Mba Novi berangkat ngulak?',
          inputType: 'choice_other',
          options: ['Hari tertentu yang sudah rutin', 'Banyak barang rak terlihat menipis', 'Setelah uang kas / modal terkumpul'],
          allowNA: true,
        },
      ],
    },
  ],

  4: [
    {
      when: ['Selalu sama (terjadwal)'],
      label: 'Jadwal Ngulak Teratur',
      items: [
        {
          id: 'q4_a1',
          level: 1,
          question: 'Hari apa saja jadwal tetap ngulaknya, dan bagaimana jika ada barang habis di luar jadwal?',
          inputType: 'text',
          placeholder: 'Contoh: Tiap Senin & Kamis, kalau darurat beli di agen dekat...',
        },
      ],
    },
    {
      when: ['Tergantung kondisi stok di toko', 'Kombinasi keduanya'],
      label: 'Ngulak Berdasarkan Kondisi Stok',
      items: [
        {
          id: 'q4_b1',
          level: 1,
          question: 'Apakah pernah terjadi keterlambatan ngulak sehingga barang keburu habis sebelum sempat dibeli?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
          deeper: [
            {
              when: ['Ya'],
              items: [
                {
                  id: 'q4_b1_d1',
                  level: 2,
                  question: 'Apa yang biasanya menyebabkan keterlambatan tersebut dan bagaimana cara mengatasinya?',
                  inputType: 'text',
                  placeholder: 'Contoh: Toko sedang ramai sehingga tidak sempat cek...',
                },
              ],
            },
            {
              when: ['Tidak'],
              items: [
                {
                  id: 'q4_b1_d2',
                  level: 2,
                  question: 'Bagaimana cara Mas Aris/Mba Novi menjaga agar waktu belanja tidak sampai terlambat?',
                  inputType: 'text',
                  placeholder: 'Jelaskan kebiasaan pengecekannya...',
                },
              ],
            },
          ],
        },
      ],
    },
  ],

  5: [
    {
      when: 'ANY_ANSWER',
      label: 'Rentang Lead Time Pengiriman',
      items: [
        {
          id: 'q5_1',
          level: 1,
          question: 'Berapa waktu paling lama barang pernah diterima sejak pemesanan?',
          inputType: 'duration',
          placeholder: 'Contoh: 3 hari',
          allowNA: true,
        },
      ],
    },
  ],

  6: [
    {
      when: ['Selalu sama / tepat waktu'],
      label: 'Ketepatan Pengiriman Pemasok',
      items: [
        {
          id: 'q6_a1',
          level: 1,
          question: 'Apakah ada komitmen waktu kirim tertentu dengan pemasok sehingga pengirimannya selalu konsisten?',
          inputType: 'text',
          placeholder: 'Jelaskan kesepakatan dengan pemasok...',
        },
      ],
    },
    {
      when: ['Terkadang mengalami keterlambatan', 'Sering terlambat'],
      label: 'Detail Keterlambatan Pengiriman',
      items: [
        {
          id: 'q6_b1',
          level: 1,
          question: 'Biasanya apa penyebab keterlambatan pengiriman dari pemasok?',
          inputType: 'choice_other',
          options: ['Stok di pemasok sedang terbatas', 'Antrean pengiriman padat', 'Kendala armada / kurir', 'Faktor cuaca / jarak'],
          allowNA: true,
        },
        {
          id: 'q6_b2',
          level: 1,
          question: 'Kalau terlambat, biasanya mundur berapa lama?',
          inputType: 'duration',
          placeholder: 'Contoh: 1–2 hari',
          allowNA: true,
        },
        {
          id: 'q6_b3',
          level: 1,
          question: 'Apakah keterlambatan tersebut pernah sampai membuat stok di Toko Malik kosong?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  7: [
    {
      when: ['Ya'],
      label: 'Rincian Biaya Transportasi / Ongkir',
      items: [
        {
          id: 'q7_a1',
          level: 1,
          question: 'Rata-rata berapa kisaran biaya pengiriman atau transportasi setiap kali membeli barang?',
          inputType: 'number',
          prefix: 'Rp',
          placeholder: 'Contoh: 30000',
          allowNA: true,
        },
        {
          id: 'q7_a2',
          level: 1,
          question: 'Apakah biaya tambahan tersebut ikut dimasukkan ke perhitungan harga modal barang?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Ketentuan Bebas Biaya Kirim',
      items: [
        {
          id: 'q7_b1',
          level: 1,
          question: 'Apakah bebas biaya kirim tersebut memang standar pemasok atau karena minimal pembelian tertentu?',
          inputType: 'text',
          placeholder: 'Jelaskan ketentuannya...',
        },
      ],
    },
  ],

  9: [
    {
      when: ['Ya'],
      label: 'Media & Detail Daftar Belanja',
      items: [
        {
          id: 'q9_a1',
          level: 1,
          question: 'Daftar barang yang akan dibeli biasanya dicatat di mana?',
          inputType: 'choice_other',
          options: ['Kertas / buku catatan', 'Catatan HP / WhatsApp', 'Langsung menandai nota lama'],
          allowNA: true,
        },
        {
          id: 'q9_a2',
          level: 1,
          question: 'Apakah daftar tersebut sudah dilengkapi jumlah perkiraan yang mau dibeli?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Tanpa Daftar Belanja Tertulis',
      items: [
        {
          id: 'q9_b1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi mengingat seluruh barang yang perlu dibeli agar tidak terlewat?',
          inputType: 'text',
          placeholder: 'Contoh: Mengingat saat keliling rak sebelum berangkat...',
        },
        {
          id: 'q9_b2',
          level: 1,
          question: 'Apakah pernah ada barang penting yang kelupaan dibeli saat sudah sampai di pemasok?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  11: [
    {
      when: ['Satu pemasok'],
      label: 'Ketergantungan Satu Pemasok',
      items: [
        {
          id: 'q11_a1',
          level: 1,
          question: 'Apa alasan utama membeli dari satu pemasok saja, dan bagaimana jika pemasok itu sedang tutup?',
          inputType: 'text',
          placeholder: 'Jelaskan pertimbangan & rencana cadangannya...',
        },
      ],
    },
    {
      when: ['Beberapa pemasok'],
      label: 'Pengelolaan Banyak Pemasok',
      items: [
        {
          id: 'q11_b1',
          level: 1,
          question: 'Kira-kira ada berapa jumlah pemasok aktif yang biasa memasok ke Toko Malik?',
          inputType: 'number',
          suffix: 'pemasok',
          placeholder: 'Contoh: 5',
          allowNA: true,
        },
        {
          id: 'q11_b2',
          level: 1,
          question: 'Apakah Mas Aris/Mba Novi memiliki catatan kontak dan perbandingan harga antar pemasok?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  12: [
    {
      when: ['Ya'],
      label: 'Hubungan Pemasok Tetap',
      items: [
        {
          id: 'q12_a1',
          level: 1,
          question: 'Apakah ada kemudahan khusus dari pemasok tetap (misalnya harga khusus atau pembayaran tempo)?',
          inputType: 'choice_other',
          options: ['Harga lebih murah', 'Bisa bayar tempo / jatuh tempo', 'Prioritas stok saat barang langka', 'Tidak ada, hanya sudah cocok'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pemilihan Pemasok Fleksibel',
      items: [
        {
          id: 'q12_b1',
          level: 1,
          question: 'Apa pertimbangan utama saat memilih pemasok yang berbeda-beda untuk barang yang sama?',
          inputType: 'choice_other',
          options: ['Mencari harga paling murah', 'Ketersediaan stok saat itu', 'Kecepatan pengiriman'],
          allowNA: true,
        },
      ],
    },
  ],

  13: [
    {
      when: ['Ya'],
      label: 'Pengalaman Kekosongan di Pemasok',
      items: [
        {
          id: 'q13_a1',
          level: 1,
          question: 'Seberapa sering kekosongan stok di pemasok terjadi?',
          inputType: 'choice',
          options: ['Jarang (beberapa bulan sekali)', 'Kadang-kadang (sebulan sekali)', 'Cukup sering (hampir tiap minggu)'],
          allowNA: true,
        },
        {
          id: 'q13_a2',
          level: 1,
          question: 'Barang apa saja yang paling sering kosong di pemasok?',
          inputType: 'text',
          placeholder: 'Sebutkan jenis atau contoh barangnya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Stabilitas Pasokan',
      items: [
        {
          id: 'q13_b1',
          level: 1,
          question: 'Apakah Mas Aris/Mba Novi biasanya memesan lebih awal untuk menghindari barang kosong di pemasok?',
          inputType: 'text',
          placeholder: 'Jelaskan cara menjaga kelancaran stok...',
        },
      ],
    },
  ],

  14: [
    {
      when: ['Mencari pemasok lain'],
      label: 'Pemasok Alternatif',
      items: [
        {
          id: 'q14_a1',
          level: 1,
          question: 'Apakah harga di pemasok alternatif biasanya lebih mahal, dan apakah harga jual di toko ikut naik?',
          inputType: 'text',
          placeholder: 'Jelaskan penyesuaian harganya...',
        },
      ],
    },
    {
      when: ['Menunggu sampai barang tersedia'],
      label: 'Menunggu Pasokan',
      items: [
        {
          id: 'q14_b1',
          level: 1,
          question: 'Biasanya berapa lama waktu tunggu sampai barang tersedia kembali di pemasok?',
          inputType: 'duration',
          placeholder: 'Contoh: 3–7 hari',
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tergantung jenis barang'],
      label: 'Prioritas Penggantian Barang',
      items: [
        {
          id: 'q14_c1',
          level: 1,
          question: 'Barang seperti apa yang langsung dicarikan pemasok lain dan mana yang ditunggu saja?',
          inputType: 'text',
          placeholder: 'Contoh: Barang pokok cepat laku langsung cari pemasok lain...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI B — PENGELOLAAN DAN PENGENDALIAN STOK (15–24)
  // =========================================================================
  15: [
    {
      when: 'ANY_ANSWER',
      label: 'Evaluasi Akurasi Stok',
      items: [
        {
          id: 'q15_1',
          level: 1,
          question: 'Menurut Mas Aris/Mba Novi, apakah cara pengecekan saat ini sudah cukup akurat untuk mengetahui sisa stok?',
          inputType: 'choice',
          options: ['Sudah cukup akurat', 'Kadang masih selisih', 'Sering tidak akurat'],
          allowNA: true,
        },
      ],
    },
  ],

  16: [
    {
      when: ['Diperiksa setiap hari'],
      label: 'Pemeriksaan Stok Harian',
      items: [
        {
          id: 'q16_a1',
          level: 1,
          question: 'Siapa yang melakukan pemeriksaan harian dan kapan waktu pelaksanaannya?',
          inputType: 'choice_other',
          options: ['Pagi sebelum buka toko', 'Sela-sela melayani pembeli', 'Malam setelah tutup toko'],
          allowNA: true,
        },
        {
          id: 'q16_a2',
          level: 1,
          question: 'Apakah hasil pemeriksaan stok harian tersebut dicatat atau hanya diingat?',
          inputType: 'choice',
          options: ['Dicatat rapi', 'Dicatat jika ada yang menipis saja', 'Hanya diingat'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Hanya ketika terlihat mulai menipis'],
      label: 'Pemeriksaan Saat Menipis',
      items: [
        {
          id: 'q16_b1',
          level: 1,
          question: 'Bagaimana cara menentukan bahwa stok suatu barang sudah terlihat menipis?',
          inputType: 'text',
          placeholder: 'Contoh: Dilihat dari rak pajangan yang mulai kosong...',
        },
        {
          id: 'q16_b2',
          level: 1,
          question: 'Apakah pernah terlambat membeli ulang karena barang ternyata habis di gudang sebelum dicek?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
          deeper: [
            {
              when: ['Ya'],
              items: [
                {
                  id: 'q16_b2_d1',
                  level: 2,
                  question: 'Seberapa sering keterlambatan tersebut terjadi dan barang apa yang paling sering kena?',
                  inputType: 'text',
                  placeholder: 'Ceritakan contohnya...',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      when: ['Berkala (mingguan/bulanan)'],
      label: 'Pemeriksaan Stok Berkala',
      items: [
        {
          id: 'q16_c1',
          level: 1,
          question: 'Setiap berapa hari sekali pemeriksaan berkala dilakukan dan berapa lama prosesnya?',
          inputType: 'duration',
          placeholder: 'Contoh: Seminggu sekali, butuh 2 jam',
          allowNA: true,
        },
      ],
    },
  ],

  18: [
    {
      when: ['Ya'],
      label: 'Detail Catatan Stok Khusus',
      items: [
        {
          id: 'q18_a1',
          level: 1,
          question: 'Media apa yang digunakan untuk mencatat jumlah stok barang tersebut?',
          inputType: 'choice_other',
          options: ['Buku tulis / kartu stok', 'Microsoft Excel', 'Aplikasi kasir / HP'],
          allowNA: true,
        },
        {
          id: 'q18_a2',
          level: 1,
          question: 'Apakah catatan stok tersebut selalu terupdate tepat waktu atau sering tertunda?',
          inputType: 'choice',
          options: ['Selalu terupdate langsung', 'Kadang tertunda saat ramai', 'Sering tidak sempat dicatat'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kendala Tanpa Catatan Stok',
      items: [
        {
          id: 'q18_b1',
          level: 1,
          question: 'Kendala apa yang paling sering dirasakan karena belum ada catatan khusus jumlah stok?',
          inputType: 'text',
          placeholder: 'Contoh: Sulit tahu sisa stok di gudang tanpa mengecek fisik...',
        },
      ],
    },
  ],

  19: [
    {
      when: ['Ya'],
      label: 'Pencocokan Barang Masuk & Keluar',
      items: [
        {
          id: 'q19_a1',
          level: 1,
          question: 'Apakah Mas Aris/Mba Novi rutin mencocokkan catatan masuk-keluar dengan jumlah barang fisik di toko?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pengawasan Selisih Stok',
      items: [
        {
          id: 'q19_b1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi mendeteksi jika ada barang yang hilang atau selisih jumlahnya?',
          inputType: 'text',
          placeholder: 'Jelaskan cara pengecekannya selama ini...',
        },
      ],
    },
  ],

  21: [
    {
      when: ['Ya'],
      label: 'Penentuan Batas Minimal Stok (Reorder Point)',
      items: [
        {
          id: 'q21_a1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi menentukan batas minimal stok tersebut?',
          inputType: 'text',
          placeholder: 'Contoh: Berdasarkan perkiraan laku dalam 2–3 hari...',
        },
        {
          id: 'q21_a2',
          level: 1,
          question: 'Apakah angka batas minimalnya berbeda-beda untuk setiap jenis barang?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
          deeper: [
            {
              when: ['Ya'],
              items: [
                {
                  id: 'q21_a2_d1',
                  level: 2,
                  question: 'Boleh beri contoh 1–2 barang beserta batas minimal stoknya?',
                  inputType: 'text',
                  placeholder: 'Contoh: Barang A minimal 10 pcs, Barang B minimal 2 dus...',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kebutuhan Batas Minimal Stok',
      items: [
        {
          id: 'q21_b1',
          level: 1,
          question: 'Jika sistem menyediakan fitur batas minimal stok per barang, apakah Mas Aris/Mba Novi merasa fitur itu membantu?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  22: [
    {
      when: ['Ya'],
      label: 'Pengelolaan Stok Cadangan (Safety Stock)',
      items: [
        {
          id: 'q22_a1',
          level: 1,
          question: 'Untuk barang apa saja stok cadangan disiapkan dan di momen apa biasanya dibutuhkan?',
          inputType: 'text',
          placeholder: 'Contoh: Barang laris saat menjelang akhir pekan / hari raya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pertimbangan Belum Ada Stok Cadangan',
      items: [
        {
          id: 'q22_b1',
          level: 1,
          question: 'Apa pertimbangan belum menyediakan stok cadangan khusus (misalnya ruang gudang atau modal)?',
          inputType: 'choice_other',
          options: ['Keterbatasan modal', 'Tempat penyimpanan terbatas', 'Barang mudah dibeli sewaktu-waktu'],
          allowNA: true,
        },
      ],
    },
  ],

  24: [
    {
      when: ['Kadang-kadang', 'Cukup sering', 'Sangat sering'],
      label: 'Analisis Dampak Stok Kosong',
      items: [
        {
          id: 'q24_a1',
          level: 1,
          question: 'Apa penyebab paling sering terjadinya kekosongan stok tersebut?',
          inputType: 'choice_other',
          options: ['Pembelian pelanggan tiba-tiba melonjak', 'Terlambat cek stok / ngulak', 'Barang kosong di pemasok', 'Modal belum mencukupi'],
          allowNA: true,
        },
        {
          id: 'q24_a2',
          level: 1,
          question: 'Bagaimana dampak terhadap pelanggan ketika barang yang dicari sedang kosong?',
          inputType: 'choice_other',
          options: ['Pelanggan pindah ke toko lain', 'Pelanggan mau beli barang pengganti', 'Pelanggan pesan dulu / kembali lagi'],
          allowNA: true,
        },
        {
          id: 'q24_a3',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi mengatasi kondisi tersebut agar tidak sering terulang?',
          inputType: 'text',
          placeholder: 'Jelaskan langkah penanganannya...',
        },
      ],
    },
    {
      when: ['Jarang sekali'],
      label: 'Pencegahan Stok Kosong',
      items: [
        {
          id: 'q24_b1',
          level: 1,
          question: 'Apa kebiasaan baik di Toko Malik sehingga kondisi stok kosong jarang sekali terjadi?',
          inputType: 'text',
          placeholder: 'Jelaskan prosedur pencegahannya...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI C — JUMLAH PEMBELIAN DAN KETERBATASAN MODAL (25–34)
  // =========================================================================
  25: [
    {
      when: ['Ya'],
      label: 'Kuantitas Beli Tetap',
      items: [
        {
          id: 'q25_a1',
          level: 1,
          question: 'Biasanya berapa satuan atau kelipatan pembelian tetap yang digunakan (misalnya per dus/lusin)?',
          inputType: 'text',
          placeholder: 'Contoh: Selalu beli 2 dus per item...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Faktor Perubahan Jumlah Beli',
      items: [
        {
          id: 'q25_b1',
          level: 1,
          question: 'Apa faktor utama yang membuat jumlah pembelian naik atau turun tiap kali ngulak?',
          inputType: 'choice_other',
          options: ['Ramai/sepinya penjualan minggu itu', 'Kondisi modal tersedia', 'Adanya promo / kenaikan harga pemasok', 'Sisa stok di gudang'],
          allowNA: true,
        },
      ],
    },
  ],

  27: [
    {
      when: ['Perkiraan penjualan'],
      label: 'Berbasis Perkiraan Penjualan',
      items: [
        {
          id: 'q27_a1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi membuat perkiraan penjualan untuk beberapa hari ke depan?',
          inputType: 'text',
          placeholder: 'Contoh: Melihat tren penjualan minggu sebelumnya...',
        },
      ],
    },
    {
      when: ['Kondisi stok yang tersisa'],
      label: 'Berbasis Sisa Stok',
      items: [
        {
          id: 'q27_b1',
          level: 1,
          question: 'Apakah pembelian biasanya langsung mengisi penuh rak/gudang atau ada batas maksimal tertentu?',
          inputType: 'text',
          placeholder: 'Jelaskan patokan pengisian stoknya...',
        },
      ],
    },
    {
      when: ['Keduanya dipertimbangkan'],
      label: 'Kombinasi Penjualan & Sisa Stok',
      items: [
        {
          id: 'q27_c1',
          level: 1,
          question: 'Jika stok masih lumayan tetapi penjualan diprediksi ramai, apakah tetap melakukan pembelian lebih awal?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  28: [
    {
      when: ['Ya'],
      label: 'Sumber Perkiraan Penjualan Harian',
      items: [
        {
          id: 'q28_a1',
          level: 1,
          question: 'Perkiraan penjualan harian tersebut didapat dari ingatan pengalaman atau catatan?',
          inputType: 'choice',
          options: ['Dari pengalaman / ingatan sehari-hari', 'Dari catatan penjualan', 'Kombinasi keduanya'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kebutuhan Data Rata-Rata Penjualan',
      items: [
        {
          id: 'q28_b1',
          level: 1,
          question: 'Apakah sulit menentukan jumlah kulakan ideal jika belum mengetahui rata-rata barang terjual per hari?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  29: [
    {
      when: ['Ya'],
      label: 'Ketentuan Minimal Order Pemasok',
      items: [
        {
          id: 'q29_a1',
          level: 1,
          question: 'Barang apa saja yang memiliki minimal pembelian dari pemasok, dan berapa minimalnya?',
          inputType: 'text',
          placeholder: 'Contoh: Barang X minimal 1 karton / 12 pcs...',
        },
        {
          id: 'q29_a2',
          level: 1,
          question: 'Apakah aturan minimal pembelian tersebut kadang memengaruhi alokasi modal toko?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kebebasan Kuantitas Order',
      items: [
        {
          id: 'q29_b1',
          level: 1,
          question: 'Jadi seluruh barang dapat dibeli fleksibel dalam jumlah kecil maupun besar sesuai kebutuhan?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  30: [
    {
      when: ['Ya'],
      label: 'Skema Diskon Pembelian Pemasok',
      items: [
        {
          id: 'q30_a1',
          level: 1,
          question: 'Bentuk potongan harga dari pemasok biasanya seperti apa?',
          inputType: 'choice_other',
          options: ['Potongan persen (%)', 'Potongan rupiah per dus/unit', 'Bonus tambahan barang'],
          allowNA: true,
        },
        {
          id: 'q30_a2',
          level: 1,
          question: 'Apakah Mas Aris/Mba Novi sering memanfaatkan potongan beli banyak meski stok di toko masih cukup?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Harga Beli Standar',
      items: [
        {
          id: 'q30_b1',
          level: 1,
          question: 'Apakah harga dari pemasok tetap sama baik beli sedikit maupun banyak?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  31: [
    {
      when: ['Ya'],
      label: 'Penanganan Keterbatasan Modal',
      items: [
        {
          id: 'q31_a1',
          level: 1,
          question: 'Seberapa sering kendala modal terjadi saat ingin membeli stok?',
          inputType: 'choice',
          options: ['Jarang (saat momen tertentu saja)', 'Kadang-kadang', 'Cukup sering'],
          allowNA: true,
        },
        {
          id: 'q31_a2',
          level: 1,
          question: 'Langkah apa yang biasanya diambil ketika modal tidak cukup untuk membeli semua daftar belanja?',
          inputType: 'choice_other',
          options: ['Utamakan barang cepat laku dulu', 'Kurangi jumlah pembelian tiap item', 'Menggunakan sistem bayar tempo ke pemasok'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pengelolaan Arus Kas Modal',
      items: [
        {
          id: 'q31_b1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi menjaga perputaran modal agar selalu siap ketika waktunya ngulak?',
          inputType: 'text',
          placeholder: 'Contoh: Uang penjualan langsung disisihkan khusus kulakan...',
        },
      ],
    },
  ],

  33: [
    {
      when: ['Ya'],
      label: 'Pola Pembelian Bertahap',
      items: [
        {
          id: 'q33_a1',
          level: 1,
          question: 'Biasanya dibagi menjadi berapa tahap dan barang apa yang didahulukan di tahap pertama?',
          inputType: 'text',
          placeholder: 'Jelaskan urutan prioritas pembelian bertahapnya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pembelian Sekaligus',
      items: [
        {
          id: 'q33_b1',
          level: 1,
          question: 'Apakah seluruh pembelian selalu dibayar tunai lunas di tempat atau ada sistem tempo?',
          inputType: 'choice',
          options: ['Selalu tunai lunas', 'Sebagian tunai, sebagian tempo', 'Mayoritas tempo'],
          allowNA: true,
        },
      ],
    },
  ],

  34: [
    {
      when: ['Ya'],
      label: 'Penanganan Stok Menumpuk (Overstock)',
      items: [
        {
          id: 'q34_a1',
          level: 1,
          question: 'Barang apa yang pernah menumpuk dan apa yang memicu pembelian terlalu banyak saat itu?',
          inputType: 'text',
          placeholder: 'Contoh: Beli banyak karena tergiur harga promo tapi ternyata lambat laku...',
        },
        {
          id: 'q34_a2',
          level: 1,
          question: 'Bagaimana cara Toko Malik menghabiskan stok yang menumpuk tersebut?',
          inputType: 'choice_other',
          options: ['Diberi potongan harga / promo', 'Ditawarkan ke pembeli grosir', 'Dibiarkan terjual bertahap', 'Ditukar / retur ke pemasok'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pencegahan Overstock',
      items: [
        {
          id: 'q34_b1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi memastikan jumlah pembelian tidak berlebihan hingga menumpuk?',
          inputType: 'text',
          placeholder: 'Jelaskan batas atau prinsip pengadaan barangnya...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI D — PENERIMAAN DAN PEMERIKSAAN BARANG (35–43)
  // =========================================================================
  36: [
    {
      when: ['Ya'],
      label: 'Pemeriksaan Menyeluruh Barang Datang',
      items: [
        {
          id: 'q36_a1',
          level: 1,
          question: 'Berapa lama biasanya waktu yang dibutuhkan untuk memeriksa barang satu per satu saat datang?',
          inputType: 'duration',
          placeholder: 'Contoh: 15–30 menit',
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pemeriksaan Parsial / Sampel',
      items: [
        {
          id: 'q36_b1',
          level: 1,
          question: 'Bagian apa saja yang biasa dicek (misal hitung jumlah dus saja), dan apakah pernah ada selisih yang baru ketahuan belakangan?',
          inputType: 'text',
          placeholder: 'Jelaskan proses pengecekan yang berjalan saat ini...',
        },
      ],
    },
  ],

  38: [
    {
      when: ['Ya'],
      label: 'Aspek Pemeriksaan Fisik',
      items: [
        {
          id: 'q38_a1',
          level: 1,
          question: 'Hal fisik apa saja yang paling diperhatikan saat barang diperiksa?',
          inputType: 'choice_other',
          options: ['Kemasan utuh / tidak bocor atau penyok', 'Tanggal kedaluwarsa (expired date)', 'Kesesuaian varian / ukuran'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Deteksi Barang Rusak',
      items: [
        {
          id: 'q38_b1',
          level: 1,
          question: 'Kapan biasanya baru diketahui jika ternyata ada barang yang rusak atau cacat?',
          inputType: 'text',
          placeholder: 'Contoh: Saat mau dipajang di rak atau saat pelanggan memilih...',
        },
      ],
    },
  ],

  39: [
    {
      when: ['Ya'],
      label: 'Prosedur Penanganan Ketidaksesuaian Barang',
      items: [
        {
          id: 'q39_a1',
          level: 1,
          question: 'Kasus mana yang paling sering ditemukan saat barang diterima?',
          inputType: 'choice_other',
          options: ['Jumlah kurang dari nota', 'Barang rusak / cacat kemasan', 'Salah kirim jenis / ukuran', 'Mendekati tanggal kedaluwarsa'],
          allowNA: true,
        },
        {
          id: 'q39_a2',
          level: 1,
          question: 'Bagaimana proses komplain kepada pemasok dilakukan?',
          inputType: 'choice_other',
          options: ['Langsung disampaikan ke kurir saat itu', 'Foto bukti & kirim lewat WhatsApp pemasok', 'Dilaporkan saat kunjungan / ngulak berikutnya'],
          allowNA: true,
        },
        {
          id: 'q39_a3',
          level: 1,
          question: 'Apakah barang kurang/rusak tersebut dicatat khusus di nota atau buku penerimaan?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Antisipasi Ketidaksesuaian',
      items: [
        {
          id: 'q39_b1',
          level: 1,
          question: 'Jika suatu saat ditemukan barang rusak atau jumlah kurang, prosedur apa yang akan diterapkan?',
          inputType: 'text',
          placeholder: 'Jelaskan langkah antisipasi toko...',
        },
      ],
    },
  ],

  41: [
    {
      when: ['Ya'],
      label: 'Proses Retur / Penggantian Pemasok',
      items: [
        {
          id: 'q41_a1',
          level: 1,
          question: 'Biasanya bentuk penggantian dari pemasok berupa apa?',
          inputType: 'choice',
          options: ['Ditukar barang baru yang sesuai', 'Dipotong dari tagihan / nota berikutnya', 'Pengembalian uang tunai'],
          allowNA: true,
        },
        {
          id: 'q41_a2',
          level: 1,
          question: 'Berapa lama rata-rata proses retur atau penggantian barang sampai selesai?',
          inputType: 'duration',
          placeholder: 'Contoh: 1–3 hari atau pengiriman berikutnya',
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Penanganan Barang Tidak Bisa Diretur',
      items: [
        {
          id: 'q41_b1',
          level: 1,
          question: 'Kalau tidak bisa ditukar ke pemasok, biasanya barang tersebut diapakan agar kerugian bisa diminimalkan?',
          inputType: 'text',
          placeholder: 'Contoh: Dijual murah atau dipakai sendiri...',
        },
      ],
    },
  ],

  42: [
    {
      when: ['Ya'],
      label: 'Pencatatan Barang Masuk ke Stok',
      items: [
        {
          id: 'q42_a1',
          level: 1,
          question: 'Dicatat di media apa dan siapa yang bertugas memasukkan catatan barang masuk tersebut?',
          inputType: 'text',
          placeholder: 'Jelaskan media & penanggung jawabnya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Tanpa Pencatatan Langsung Stok Masuk',
      items: [
        {
          id: 'q42_b1',
          level: 1,
          question: 'Jadi barang setelah dicek langsung ditata ke rak/gudang dan hanya menyimpan nota pembeliannya saja?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  43: [
    {
      when: 'ANY_ANSWER',
      label: 'Pengarsipan Nota Pembelian',
      items: [
        {
          id: 'q43_1',
          level: 1,
          question: 'Apakah pernah kesulitan mencari nota pembelian lama ketika ingin mengecek harga modal atau riwayat beli?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI E — HARGA MODAL DAN HARGA JUAL (44–52)
  // =========================================================================
  45: [
    {
      when: ['Ya'],
      label: 'Metode Penetapan Margin',
      items: [
        {
          id: 'q45_a1',
          level: 1,
          question: 'Tambahan keuntungannya biasanya dihitung dengan persentase (%) atau nominal rupiah tetap?',
          inputType: 'choice',
          options: ['Persentase (%)', 'Nominal Rupiah tetap', 'Kombinasi keduanya'],
          allowNA: true,
        },
        {
          id: 'q45_a2',
          level: 1,
          question: 'Kira-kira berapa kisaran keuntungan yang biasa diambil?',
          inputType: 'text',
          placeholder: 'Contoh: 10%–20% atau Rp500–Rp2.000 per item...',
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Metode Harga Alternatif',
      items: [
        {
          id: 'q45_b1',
          level: 1,
          question: 'Kalau bukan dari harga beli + margin, patokan apa yang dipakai untuk menentukan harga jual?',
          inputType: 'text',
          placeholder: 'Jelaskan dasar penentuan harganya...',
        },
      ],
    },
  ],

  46: [
    {
      when: ['Ya'],
      label: 'Perbedaan Margin Antar Jenis Barang',
      items: [
        {
          id: 'q46_a1',
          level: 1,
          question: 'Jenis barang apa yang margin keuntungannya tipis dan barang apa yang marginnya lebih besar?',
          inputType: 'text',
          placeholder: 'Contoh: Barang kebutuhan pokok margin tipis, barang lain lebih tinggi...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Margin Seragam',
      items: [
        {
          id: 'q46_b1',
          level: 1,
          question: 'Berapa persentase keuntungan rata-rata yang diberlakukan secara umum?',
          inputType: 'number',
          suffix: '%',
          placeholder: 'Contoh: 10',
          allowNA: true,
        },
      ],
    },
  ],

  47: [
    {
      when: ['Mengikuti harga pasar', 'Disesuaikan dengan harga toko lain', 'Kombinasi keduanya'],
      label: 'Pemantauan Harga Pasar / Pesaing',
      items: [
        {
          id: 'q47_1',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi memantau harga pasar atau harga toko sekitar agar tetap bersaing?',
          inputType: 'text',
          placeholder: 'Contoh: Info dari pembeli, pemasok, atau survei langsung...',
        },
      ],
    },
  ],

  48: [
    {
      when: ['Mengikuti perubahan harga pemasok', 'Sering berubah'],
      label: 'Dinamika Perubahan Harga',
      items: [
        {
          id: 'q48_a1',
          level: 1,
          question: 'Jenis barang apa yang harganya paling sering mengalami perubahan?',
          inputType: 'text',
          placeholder: 'Sebutkan contoh barangnya...',
        },
        {
          id: 'q48_a2',
          level: 1,
          question: 'Bagaimana cara Mas Aris/Mba Novi menginfokan perubahan harga baru tersebut kepada Mba Novi / pengelola toko?',
          inputType: 'choice_other',
          options: ['Disampaikan lisan langsung', 'Ditulis di catatan / tempel label baru', 'Dikirim lewat WhatsApp'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Jarang berubah'],
      label: 'Kestabilan Harga Jual',
      items: [
        {
          id: 'q48_b1',
          level: 1,
          question: 'Kapan biasanya harga jual di toko baru benar-benar perlu diperbarui?',
          inputType: 'text',
          placeholder: 'Contoh: Hanya jika kenaikan dari pemasok sudah cukup besar...',
        },
      ],
    },
  ],

  50: [
    {
      when: ['Ya'],
      label: 'Penyesuaian Harga Stok Lama vs Baru',
      items: [
        {
          id: 'q50_a1',
          level: 1,
          question: 'Untuk stok lama yang dibeli dengan modal lama, apakah harga jualnya ikut langsung naik atau tunggu stok baru?',
          inputType: 'choice',
          options: ['Langsung ikut harga baru', 'Tunggu stok lama habis dulu', 'Tergantung seberapa besar kenaikannya'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Penahanan Harga Jual',
      items: [
        {
          id: 'q50_b1',
          level: 1,
          question: 'Jika harga pemasok naik tetapi harga jual ditahan, batas kenaikan berapa yang membuat harga jual akhirnya ikut naik?',
          inputType: 'text',
          placeholder: 'Jelaskan pertimbangannya...',
        },
      ],
    },
  ],

  51: [
    {
      when: ['Ya'],
      label: 'Media Catatan Daftar Harga',
      items: [
        {
          id: 'q51_a1',
          level: 1,
          question: 'Di mana catatan harga modal dan harga jual tersebut disimpan?',
          inputType: 'choice_other',
          options: ['Buku daftar harga', 'Label harga pada barang / rak', 'File di HP / laptop'],
          allowNA: true,
        },
        {
          id: 'q51_a2',
          level: 1,
          question: 'Apakah catatan harga tersebut rutin diperbarui setiap ada harga baru?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pengecekan Harga Saat Lupa',
      items: [
        {
          id: 'q51_b1',
          level: 1,
          question: 'Kalau sewaktu-waktu lupa harga modal atau harga jual suatu barang, bagaimana cara mengeceknya?',
          inputType: 'text',
          placeholder: 'Contoh: Buka tumpukan nota pembelian terakhir...',
        },
      ],
    },
  ],

  52: [
    {
      when: ['Ya'],
      label: 'Penanganan Kesulitan Mengingat Harga',
      items: [
        {
          id: 'q52_a1',
          level: 1,
          question: 'Saat Mba Novi lupa harga barang di depan pembeli, apa yang biasanya dilakukan?',
          inputType: 'choice_other',
          options: ['Bertanya langsung ke Mas Aris/Mba Novi', 'Mengecek nota atau catatan harga', 'Memperkirakan harga yang mirip'],
          allowNA: true,
        },
        {
          id: 'q52_a2',
          level: 1,
          question: 'Apakah kondisi tersebut kadang membuat pelayanan pembeli menjadi lebih lama?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Cara Mengingat Harga dengan Baik',
      items: [
        {
          id: 'q52_b1',
          level: 1,
          question: 'Apa yang membantu Mba Novi mengingat harga barang dengan mudah (misal ada label harga di rak)?',
          inputType: 'text',
          placeholder: 'Jelaskan caranya...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI F — PENJUALAN GROSIR DAN ECERAN (53–62)
  // =========================================================================
  55: [
    {
      when: ['Jumlah barang yang dibeli'],
      label: 'Aturan Grosir Berbasis Jumlah Barang',
      items: [
        {
          id: 'q55_a1',
          level: 1,
          question: 'Berapa batas minimal jumlah pembelian agar pembeli mendapat harga grosir?',
          inputType: 'number',
          suffix: 'unit / pcs',
          placeholder: 'Contoh: 5 atau 12',
          allowNA: true,
        },
        {
          id: 'q55_a2',
          level: 1,
          question: 'Berapa kisaran perbedaan / potongan harga antara grosir dan eceran?',
          inputType: 'text',
          placeholder: 'Contoh: Lebih murah Rp500–Rp1.500 per pcs atau sekitar 5%...',
        },
        {
          id: 'q55_a3',
          level: 1,
          question: 'Apakah ada tingkatan harga grosir (misal beli 5, beli 12, beli 1 dus harganya berbeda)?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
          deeper: [
            {
              when: ['Ya'],
              items: [
                {
                  id: 'q55_a3_d1',
                  level: 2,
                  question: 'Boleh berikan contoh tingkatan jumlah dan perbedaan harganya?',
                  inputType: 'text',
                  placeholder: 'Contoh: 1–4 pcs eceran, 5–11 pcs grosir 1, 12+ pcs grosir 2...',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      when: ['Total nominal belanja'],
      label: 'Aturan Grosir Berbasis Nominal Belanja',
      items: [
        {
          id: 'q55_b1',
          level: 1,
          question: 'Berapa nominal minimal total belanja untuk mendapatkan harga grosir?',
          inputType: 'number',
          prefix: 'Rp',
          placeholder: 'Contoh: 200000',
          allowNA: true,
        },
        {
          id: 'q55_b2',
          level: 1,
          question: 'Apakah nominal tersebut berlaku untuk campuran berbagai barang atau harus satu jenis barang?',
          inputType: 'choice',
          options: ['Boleh campur berbagai barang', 'Harus satu jenis barang', 'Tergantung kesepakatan'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Kombinasi keduanya'],
      label: 'Aturan Grosir Gabungan',
      items: [
        {
          id: 'q55_c1',
          level: 1,
          question: 'Bagaimana aturan penerapan gabungan antara minimal jumlah barang dan total nominal belanjanya?',
          inputType: 'text',
          placeholder: 'Jelaskan syarat yang berlaku di Toko Malik...',
        },
      ],
    },
  ],

  56: [
    {
      when: ['Ya'],
      label: 'Detail Minimal Jumlah Grosir',
      items: [
        {
          id: 'q56_a1',
          level: 1,
          question: 'Apakah minimal jumlah tersebut harus untuk 1 varian barang yang sama atau boleh campur varian?',
          inputType: 'choice',
          options: ['Harus barang/varian yang sama', 'Boleh campur varian dalam satu merek/jenis', 'Bebas campur'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kriteria Grosir Tanpa Minimal Jumlah',
      items: [
        {
          id: 'q56_b1',
          level: 1,
          question: 'Jika tidak ada minimal jumlah, apa dasar pemberian harga grosir (misal status pelanggan/warung)?',
          inputType: 'text',
          placeholder: 'Contoh: Khusus pelanggan tetap atau pemilik warung...',
        },
      ],
    },
  ],

  57: [
    {
      when: ['Hanya barang tertentu'],
      label: 'Barang Khusus Harga Grosir',
      items: [
        {
          id: 'q57_a1',
          level: 1,
          question: 'Barang apa saja yang memiliki harga grosir dan mana yang hanya dijual eceran?',
          inputType: 'text',
          placeholder: 'Sebutkan contoh kelompok barangnya...',
        },
      ],
    },
    {
      when: ['Berlaku untuk semua barang'],
      label: 'Ketentuan Merata',
      items: [
        {
          id: 'q57_b1',
          level: 1,
          question: 'Apakah minimal pembeliannya sama untuk semua barang atau berbeda tiap produk?',
          inputType: 'choice',
          options: ['Sama untuk semua barang', 'Berbeda tergantung jenis barang'],
          allowNA: true,
        },
      ],
    },
  ],

  59: [
    {
      when: ['Masih bisa berubah sesuai kesepakatan', 'Ada patokan tapi bisa nego'],
      label: 'Fleksibilitas & Batas Nego Harga Grosir',
      items: [
        {
          id: 'q59_a1',
          level: 1,
          question: 'Siapa yang berwenang memutuskan harga nego grosir (hanya Mas Aris/Mba Novi juga boleh)?',
          inputType: 'choice',
          options: ['Hanya Mas Aris/Mba Novi', 'Mas Aris/Mba Novi', 'Mba Novi boleh dengan batas tertentu'],
          allowNA: true,
        },
        {
          id: 'q59_a2',
          level: 1,
          question: 'Bagaimana cara memastikan harga nego tidak sampai di bawah harga modal?',
          inputType: 'text',
          placeholder: 'Jelaskan cara pengecekan batas modalnya...',
        },
      ],
    },
    {
      when: ['Sudah ditentukan sebelumnya (tetap)'],
      label: 'Harga Grosir Tetap',
      items: [
        {
          id: 'q59_b1',
          level: 1,
          question: 'Apakah daftar harga grosir tetap tersebut sudah dicatat rapi agar mudah dilihat saat melayani?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  60: [
    {
      when: ['Ya'],
      label: 'Situasi Sulit Membedakan Harga',
      items: [
        {
          id: 'q60_a1',
          level: 1,
          question: 'Pada situasi seperti apa Mba Novi paling sering merasa bingung membedakan harga eceran dan grosir?',
          inputType: 'text',
          placeholder: 'Contoh: Saat pembeli beli banyak jenis barang sekaligus dan toko ramai...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Kemudahan Membedakan Harga',
      items: [
        {
          id: 'q60_b1',
          level: 1,
          question: 'Bagaimana cara Mba Novi memastikan tidak tertukar antara harga eceran dan grosir?',
          inputType: 'text',
          placeholder: 'Jelaskan caranya...',
        },
      ],
    },
  ],

  61: [
    {
      when: ['Ya'],
      label: 'Analisis Kesalahan Harga Eceran/Grosir',
      items: [
        {
          id: 'q61_a1',
          level: 1,
          question: 'Apa penyebab paling sering terjadinya kesalahan pemberian harga tersebut?',
          inputType: 'choice_other',
          options: ['Salah ingat harga saat ramai', 'Tertukar antara harga eceran & grosir', 'Belum tahu ada pembaruan harga', 'Pembelian campur banyak item'],
          allowNA: true,
        },
        {
          id: 'q61_a2',
          level: 1,
          question: 'Siapa yang biasanya menangani transaksi saat itu dan bagaimana kesalahan tersebut diperbaiki?',
          inputType: 'text',
          placeholder: 'Jelaskan cara koreksi atau penanganannya ke pelanggan...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pencegahan Kesalahan Harga',
      items: [
        {
          id: 'q61_b1',
          level: 1,
          question: 'Langkah apa yang selama ini dilakukan agar tidak terjadi kesalahan pemberian harga ke pelanggan?',
          inputType: 'text',
          placeholder: 'Jelaskan prosedur pengecekannya...',
        },
      ],
    },
  ],

  62: [
    {
      when: ['Ya'],
      label: 'Desain Fitur Harga Grosir & Eceran di Sistem',
      items: [
        {
          id: 'q62_a1',
          level: 1,
          question: 'Saat transaksi di sistem nanti, bagaimana cara pemilihan harga grosir yang paling nyaman?',
          inputType: 'choice',
          options: [
            'Otomatis berubah ke grosir saat jumlah mencapai batas minimal',
            'Dipilih manual tombol Eceran / Grosir saat kasir',
            'Otomatis tapi tetap bisa diubah manual jika nego',
          ],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Preferensi Tampilan Harga',
      items: [
        {
          id: 'q62_b1',
          level: 1,
          question: 'Tampilan harga seperti apa yang menurut Mas Aris/Mba Novi paling mudah digunakan?',
          inputType: 'text',
          placeholder: 'Jelaskan usulannya...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI G — PROSES PENJUALAN DAN PENCATATAN TRANSAKSI (63–69)
  // =========================================================================
  64: [
    {
      when: ['Hanya dihitung kalkulator'],
      label: 'Transaksi Tanpa Pencatatan Detail',
      items: [
        {
          id: 'q64_a1',
          level: 1,
          question: 'Karena hanya dihitung kalkulator, bagaimana cara Mas Aris/Mba Novi mengetahui jumlah barang terjual dan pendapatan harian?',
          inputType: 'text',
          placeholder: 'Contoh: Menghitung total uang tunai di laci di akhir hari...',
        },
        {
          id: 'q64_a2',
          level: 1,
          question: 'Apakah pernah merasa jumlah uang di laci kurang cocok dengan perkiraan barang yang keluar?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Menggunakan buku catatan', 'Menggunakan nota', 'Kombinasi buku/nota & kalkulator'],
      label: 'Detail Pencatatan Manual',
      items: [
        {
          id: 'q64_b1',
          level: 1,
          question: 'Apakah setiap transaksi (termasuk belanja kecil) selalu dicatat, atau hanya transaksi grosir/besar saja?',
          inputType: 'choice',
          options: ['Semua transaksi dicatat', 'Hanya transaksi nominal besar / grosir', 'Hanya jika pembeli minta nota'],
          allowNA: true,
        },
        {
          id: 'q64_b2',
          level: 1,
          question: 'Apa kendala utama dari pencatatan manual tersebut terutama saat toko sedang ramai?',
          inputType: 'text',
          placeholder: 'Contoh: Menulis nota manual memakan waktu saat antrean panjang...',
        },
      ],
    },
  ],

  65: [
    {
      when: ['Ya'],
      label: 'Pemanfaatan Catatan Jumlah Terjual',
      items: [
        {
          id: 'q65_a1',
          level: 1,
          question: 'Apakah catatan jumlah barang terjual tersebut rutin direkap untuk memperbarui sisa stok?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Tanpa Catatan Kuantitas Terjual',
      items: [
        {
          id: 'q65_b1',
          level: 1,
          question: 'Tanpa mencatat jumlah terjual per barang, bagaimana cara memastikan stok barang cepat laku tetap terpantau?',
          inputType: 'text',
          placeholder: 'Jelaskan cara pemantauannya...',
        },
      ],
    },
  ],

  66: [
    {
      when: ['Ya'],
      label: 'Isi Rekap Penjualan Harian',
      items: [
        {
          id: 'q66_a1',
          level: 1,
          question: 'Data apa saja yang dicatat dalam rekap harian tersebut?',
          inputType: 'choice_other',
          options: ['Total uang masuk (omzet) saja', 'Omzet & pengeluaran belanja harian', 'Lengkap dengan estimasi keuntungan'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Evaluasi Penjualan Tanpa Rekap Harian',
      items: [
        {
          id: 'q66_b1',
          level: 1,
          question: 'Selama ini bagaimana cara mengevaluasi perkembangan penjualan per minggu atau per bulan?',
          inputType: 'text',
          placeholder: 'Jelaskan cara memantau perkembangan toko...',
        },
      ],
    },
  ],

  68: [
    {
      when: ['Ya'],
      label: 'Penyebab Kesulitan Menghitung Keuntungan',
      items: [
        {
          id: 'q68_a1',
          level: 1,
          question: 'Faktor apa yang paling membuat perhitungan keuntungan sulit dilakukan?',
          inputType: 'choice_other',
          options: ['Catatan transaksi belum lengkap', 'Harga modal barang sering berubah', 'Kas toko dan kebutuhan pribadi tercampur', 'Tidak ada waktu menghitung manual'],
          allowNA: true,
        },
        {
          id: 'q68_a2',
          level: 1,
          question: 'Selama ini bagaimana cara Mas Aris/Mba Novi memperkirakan untung atau rugi toko?',
          inputType: 'text',
          placeholder: 'Jelaskan cara perkiraannya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Metode Hitung Keuntungan Saat Ini',
      items: [
        {
          id: 'q68_b1',
          level: 1,
          question: 'Bagaimana rumus atau langkah yang biasa Mas Aris/Mba Novi pakai untuk menghitung keuntungan penjualan?',
          inputType: 'text',
          placeholder: 'Jelaskan langkah perhitungannya...',
        },
      ],
    },
  ],

  69: [
    {
      when: ['Ya'],
      label: 'Detail Kesalahan Perhitungan Transaksi',
      items: [
        {
          id: 'q69_a1',
          level: 1,
          question: 'Dalam kondisi apa kesalahan hitung total belanja paling sering terjadi?',
          inputType: 'choice_other',
          options: ['Antrean pembeli sedang ramai', 'Satu pembeli mengambil banyak item', 'Salah tekan angka di kalkulator', 'Salah harga satuan'],
          allowNA: true,
        },
        {
          id: 'q69_a2',
          level: 1,
          question: 'Bagaimana biasanya kesalahan tersebut diketahui dan diselesaikan?',
          inputType: 'text',
          placeholder: 'Jelaskan penanganannya...',
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pencegahan Salah Hitung',
      items: [
        {
          id: 'q69_b1',
          level: 1,
          question: 'Bagaimana cara mengecek ulang perhitungan belanja pembeli agar selalu tepat?',
          inputType: 'text',
          placeholder: 'Contoh: Dihitung ulang bersama pembeli sebelum bayar...',
        },
      ],
    },
  ],

  // =========================================================================
  // KATEGORI H — KEBUTUHAN SISTEM INFORMASI (70–78)
  // =========================================================================
  70: [
    {
      when: ['Ya'],
      label: 'Pengguna Fitur Barang Masuk & Keluar',
      items: [
        {
          id: 'q70_a1',
          level: 1,
          question: 'Siapa saja nantinya yang akan mencatat barang masuk dan keluar di sistem?',
          inputType: 'choice_other',
          options: ['Mas Aris/Mba Novi saja', 'Mba Novi saja', 'Mas Aris/Mba Novi bersama-sama'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Prioritas Fitur Pengganti',
      items: [
        {
          id: 'q70_b1',
          level: 1,
          question: 'Fitur pencatatan apa yang menurut Mas Aris/Mba Novi lebih dibutuhkan terlebih dahulu?',
          inputType: 'text',
          placeholder: 'Sebutkan kebutuhan prioritasnya...',
        },
      ],
    },
  ],

  71: [
    {
      when: ['Ya'],
      label: 'Penyesuaian Stok Otomatis',
      items: [
        {
          id: 'q71_a1',
          level: 1,
          question: 'Apakah sistem juga perlu fitur koreksi/penyesuaian stok (stock opname) jika jumlah fisik berbeda dari sistem?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Update Stok Manual',
      items: [
        {
          id: 'q71_b1',
          level: 1,
          question: 'Bagaimana mekanisme pembaruan jumlah stok yang diinginkan di sistem?',
          inputType: 'text',
          placeholder: 'Jelaskan preferensinya...',
        },
      ],
    },
  ],

  72: [
    {
      when: ['Ya'],
      label: 'Bentuk Peringatan Stok Minimal',
      items: [
        {
          id: 'q72_a1',
          level: 1,
          question: 'Bentuk peringatan stok menipis seperti apa yang paling mudah dipahami saat membuka sistem?',
          inputType: 'choice_other',
          options: ['Tanda warna merah di halaman utama', 'Menu khusus daftar "Stok Hampir Habis"', 'Notifikasi pengingat di layar'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Alasan Tanpa Peringatan Otomatis',
      items: [
        {
          id: 'q72_b1',
          level: 1,
          question: 'Apakah melihat daftar angka stok saja sudah dirasa cukup tanpa peringatan otomatis?',
          inputType: 'text',
          placeholder: 'Jelaskan alasannya...',
        },
      ],
    },
  ],

  73: [
    {
      when: ['Ya'],
      label: 'Rekomendasi Pembelian Ulang',
      items: [
        {
          id: 'q73_a1',
          level: 1,
          question: 'Selain kapan harus beli ulang, apakah sistem juga perlu memberi saran jumlah yang sebaiknya dibeli?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Keputusan Pembelian Manual',
      items: [
        {
          id: 'q73_b1',
          level: 1,
          question: 'Jadi sistem cukup menampilkan sisa stok dan riwayat penjualan saja untuk pertimbangan Mas Aris/Mba Novi?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  74: [
    {
      when: ['Ya'],
      label: 'Detail Data Pemasok & Riwayat Beli',
      items: [
        {
          id: 'q74_a1',
          level: 1,
          question: 'Informasi pemasok apa yang paling penting disimpan di sistem?',
          inputType: 'choice_other',
          options: ['Nama, alamat & nomor WA pemasok', 'Riwayat harga beli terakhir per barang', 'Riwayat nota & status pembayaran (lunas/tempo)', 'Semua informasi di atas'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Pengelolaan Pemasok Terpisah',
      items: [
        {
          id: 'q74_b1',
          level: 1,
          question: 'Apakah data pemasok dirasa cukup disimpan di HP/kontak WhatsApp saja?',
          inputType: 'text',
          placeholder: 'Jelaskan alasannya...',
        },
      ],
    },
  ],

  75: [
    {
      when: ['Ya'],
      label: 'Hak Akses Informasi Harga Modal',
      items: [
        {
          id: 'q75_a1',
          level: 1,
          question: 'Apakah data harga modal dan keuntungan sebaiknya hanya bisa dilihat Pemilik (Mas Aris/Mba Novi) dan disembunyikan dari tampilan kasir?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Batasan Pencatatan Harga',
      items: [
        {
          id: 'q75_b1',
          level: 1,
          question: 'Jenis harga mana saja yang cukup dicatat dalam sistem?',
          inputType: 'text',
          placeholder: 'Jelaskan kebutuhan data harganya...',
        },
      ],
    },
  ],

  76: [
    {
      when: ['Ya'],
      label: 'Kebutuhan Struk & Perangkat Operasional',
      items: [
        {
          id: 'q76_a1',
          level: 1,
          question: 'Apakah sistem juga perlu bisa mencetak struk/nota atau kirim nota digital ke pembeli?',
          inputType: 'choice',
          options: ['Ya, cetak struk kertas', 'Ya, cukup nota digital (WA/PDF)', 'Keduanya bila memungkinkan', 'Tidak perlu struk'],
          allowNA: true,
        },
        {
          id: 'q76_a2',
          level: 1,
          question: 'Perangkat apa yang paling nyaman digunakan Mas Aris/Mba Novi untuk mengoperasikan sistem di toko?',
          inputType: 'choice_other',
          options: ['HP Android', 'Laptop / komputer kasir', 'Tablet', 'Bisa dibuka di HP dan laptop'],
          allowNA: true,
        },
      ],
    },
    {
      when: ['Tidak'],
      label: 'Bagian Hitung Manual',
      items: [
        {
          id: 'q76_b1',
          level: 1,
          question: 'Bagian perhitungan mana yang masih ingin dilakukan secara manual?',
          inputType: 'text',
          placeholder: 'Jelaskan alasannya...',
        },
      ],
    },
  ],

  77: [
    {
      when: 'ANY_ANSWER',
      label: 'Periode & Format Laporan',
      items: [
        {
          id: 'q77_1',
          level: 1,
          question: 'Periode laporan apa yang paling sering ingin dilihat oleh Mas Aris/Mba Novi?',
          inputType: 'choice_other',
          options: ['Harian', 'Mingguan', 'Bulanan', 'Bisa pilih tanggal bebas'],
          allowNA: true,
        },
        {
          id: 'q77_2',
          level: 1,
          question: 'Apakah laporan perlu bisa diunduh ke Excel atau PDF untuk arsip?',
          inputType: 'yes_no',
          options: ['Ya', 'Tidak'],
          allowNA: true,
        },
      ],
    },
  ],

  78: [
    {
      when: 'ANY_ANSWER',
      label: 'Harapan Utama Sistem Informasi',
      items: [
        {
          id: 'q78_1',
          level: 1,
          question: 'Jika sistem sudah berjalan nanti, perubahan apa yang paling diharapkan Mas Aris/Mba Novi dalam operasional harian Toko Malik?',
          inputType: 'text',
          placeholder: 'Tuliskan harapan utama narasumber...',
        },
      ],
    },
  ],
};

/**
 * Resolve active follow-up branch for a given parent question.
 * Returns { branchLabel, items } or null if no branch currently matches.
 */
export function getActiveFollowUpBranch(question) {
  if (!question) return null;
  const branches = FOLLOW_UP_TREES[Number(question.id)];
  if (!branches || branches.length === 0) return null;

  const selected = (question.selectedOption || '').trim();
  const textAns = (question.answer || '').trim();

  // 1. Try exact option match first
  if (selected) {
    const matched = branches.find(
      (b) => Array.isArray(b.when) && b.when.includes(selected)
    );
    if (matched) {
      return { branchKey: selected, label: matched.label, items: matched.items };
    }
  }

  // 2. Try ANY_ANSWER branch when user typed a meaningful answer (at least 3 chars)
  const anyBranch = branches.find((b) => b.when === 'ANY_ANSWER');
  if (anyBranch && (textAns.length >= 3 || selected.length > 0)) {
    return { branchKey: 'ANY_ANSWER', label: anyBranch.label, items: anyBranch.items };
  }

  return null;
}

/**
 * Helper: get all possible follow-up definitions (flattened) for a question ID
 * so Summary & Exports can print human-readable labels for saved answers.
 */
export function getFollowUpDefinitionMap(questionId) {
  const map = {};
  const branches = FOLLOW_UP_TREES[Number(questionId)] || [];
  branches.forEach((branch) => {
    (branch.items || []).forEach((item) => {
      map[item.id] = item;
      (item.deeper || []).forEach((deepGroup) => {
        (deepGroup.items || []).forEach((dItem) => {
          map[dItem.id] = dItem;
        });
      });
    });
  });
  return map;
}

/**
 * Returns a clean structured array of answered follow-ups & manual follow-ups
 * for displaying in Summary and exporting to PDF / Word / Excel.
 */
export function getStructuredFollowUpEntries(question) {
  if (!question) return [];
  const defMap = getFollowUpDefinitionMap(question.id);
  const saved = question.followUpAnswers || {};
  const entries = [];

  Object.entries(saved).forEach(([fuId, entry]) => {
    if (!entry || entry.status === 'pending' || entry.status === 'skipped') return;
    const def = defMap[fuId];
    let displayVal = entry.value || '';
    if (entry.value === 'Lainnya' && entry.otherText) {
      displayVal = `Lainnya: ${entry.otherText}`;
    } else if (def?.prefix && displayVal && entry.status === 'answered') {
      displayVal = `${def.prefix} ${displayVal}`;
    } else if (def?.suffix && displayVal && entry.status === 'answered') {
      displayVal = `${displayVal} ${def.suffix}`;
    }
    if (!displayVal) return;

    entries.push({
      id: fuId,
      level: def?.level || 1,
      question: def?.question || fuId,
      answer: displayVal,
      isManual: false,
    });
  });

  const manuals = Array.isArray(question.manualFollowUps) ? question.manualFollowUps : [];
  manuals.forEach((m) => {
    if (!m.question) return;
    entries.push({
      id: m.id,
      level: 1,
      question: m.question,
      answer: m.answer || '(Belum dijawab)',
      isManual: true,
    });
  });

  return entries;
}

