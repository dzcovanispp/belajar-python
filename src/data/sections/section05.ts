import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 5: Memecah Kode Jadi Fungsi.
 * Alur tiap materi: inti singkat -> bedah bagian kode -> contoh lengkap -> tugas praktik.
 */
const content: Record<string, LessonContent> = {
  '5.1': {
    summary:
      'Fungsi adalah kumpulan perintah yang diberi nama supaya bisa dipanggil berulang kali. Perintah return mengembalikan hasil hitungan ke pemanggilnya.',
    keywords: ['def', 'return', 'fungsi', 'function'],
    parts: [
      {
        part: 'def nama_fungsi():',
        role: 'Membuat fungsi baru; barisnya diakhiri titik dua.',
      },
      {
        part: '    return ...',
        role: 'Mengembalikan hasil ke baris yang memanggil fungsi.',
      },
      {
        part: 'nama_fungsi()',
        role: 'Memanggil fungsi supaya perintah di dalamnya dijalankan.',
      },
      {
        part: 'print(hasil)',
        role: 'Menampilkan nilai yang dikembalikan oleh fungsi.',
      },
    ],
    examples: [
      {
        title: 'Membuat fungsi penjumlahan lalu memanggilnya dua kali.',
        codeLines: [
          {
            code: 'def tambah():',
            note: 'Buat fungsi bernama tambah; tanda kurung kosong berarti belum ada data masuk.',
          },
          {
            code: '    a = 5',
            note: 'Variabel a hanya hidup di dalam fungsi ini.',
          },
          {
            code: '    b = 3',
            note: 'Variabel b juga hanya hidup di dalam fungsi.',
          },
          {
            code: '    return a + b',
            note: 'Hitung 5 + 3 lalu kembalikan hasilnya, yaitu 8, ke pemanggil.',
          },
          {
            code: 'hasil = tambah()',
            note: 'Panggil fungsi sekali; hasilnya disimpan di variabel hasil.',
          },
          {
            code: 'print(hasil)',
            note: 'Tampilkan isi hasil, yaitu 8.',
          },
          {
            code: 'print(tambah())',
            note: 'Panggil lagi langsung di dalam print; hasilnya tetap 8.',
          },
        ],
        output: '8\n8',
      },
    ],
    practice: [
      {
        title: 'Fungsi hitung luas persegi',
        goal: 'Bikin fungsi yang menghitung luas persegi lalu menampilkan hasilnya.',
        steps: [
          'Buat file baru bernama luas.py.',
          'Tulis def luas_persegi(): lalu di dalamnya buat sisi = 4 dan return sisi * sisi.',
          'Di bawah fungsi (tanpa spasi), panggil hasil = luas_persegi() lalu print(hasil).',
          'Jalankan dan cocokkan angkanya.',
        ],
        expect: '16',
        extra:
          'panggil luas_persegi() langsung di dalam print tanpa menyimpannya di variabel.',
      },
    ],
    cautions: [
      'Fungsi harus dibuat dulu (def) sebelum dipanggil; memanggil sebelum def bikin NameError.',
      'Tanpa return, fungsi mengembalikan None; print di dalam fungsi hanya menampilkan, tidak mengembalikan nilai.',
    ],
  },

  '5.2': {
    summary:
      'Parameter ditulis di dalam kurung def dan menerima data saat fungsi dipanggil. Nilai default membuat parameter boleh tidak diisi.',
    keywords: ['parameter', 'argumen', 'default', 'def'],
    parts: [
      {
        part: 'def sapa(nama):',
        role: 'nama adalah parameter, yaitu tempat data yang dikirim saat fungsi dipanggil.',
      },
      {
        part: 'sapa("Budi")',
        role: 'Budi adalah argumen, yaitu data nyata yang dikirim ke parameter nama.',
      },
      {
        part: 'def sapa(nama="Teman"):',
        role: 'Nilai default: dipakai kalau pemanggil tidak mengirim argumen.',
      },
    ],
    examples: [
      {
        title: 'Fungsi dengan parameter dan nilai default.',
        codeLines: [
          {
            code: 'def sapa(nama):',
            note: 'Fungsi ini butuh satu data yang akan disimpan di parameter nama.',
          },
          {
            code: '    print("Halo,", nama)',
            note: 'Tampilkan sapaan memakai isi parameter nama.',
          },
          {
            code: 'sapa("Budi")',
            note: 'Kirim argumen Budi; parameter nama berisi Budi.',
          },
          {
            code: 'sapa("Ani")',
            note: 'Panggil lagi dengan data lain; hasilnya ikut berubah.',
          },
          {
            code: 'def pangkat(angka, p=2):',
            note: 'pangkat punya dua parameter; p punya nilai default 2.',
          },
          {
            code: '    return angka ** p',
            note: 'Hitung angka pangkat p lalu kembalikan hasilnya.',
          },
          {
            code: 'print(pangkat(5))',
            note: 'p tidak dikirim, jadi dipakai default 2: 5 ** 2 = 25.',
          },
          {
            code: 'print(pangkat(2, 3))',
            note: 'Dua argumen dikirim: 2 ** 3 = 8.',
          },
        ],
        output: 'Halo, Budi\nHalo, Ani\n25\n8',
      },
    ],
    practice: [
      {
        title: 'Fungsi sapa dengan nama',
        goal: 'Bikin fungsi yang menyapa nama yang dikirim, lalu panggil dua kali dengan nama berbeda.',
        steps: [
          'Buat file baru bernama sapa_nama.py.',
          'Tulis def sapa(nama): dengan print("Halo,", nama) di dalamnya (digeser 4 spasi).',
          'Di bawahnya panggil sapa("Budi") lalu sapa("Ani").',
          'Jalankan dan cocokkan kedua barisnya.',
        ],
        expect: 'Halo, Budi\nHalo, Ani',
        extra:
          'tambah parameter kedua dengan default: def sapa(nama, sapaan="Halo"):, lalu coba panggil dengan dan tanpa sapaan.',
      },
    ],
    cautions: [
      'Jumlah argumen saat memanggil harus cocok dengan jumlah parameter; kurang satu bikin TypeError.',
      'Parameter yang punya nilai default harus ditaruh di paling kanan; menaruhnya di kiri sebelum parameter wajib bikin SyntaxError.',
    ],
  },

  '5.3': {
    summary:
      'Argumen bisa dikirim dengan menyebut nama parameternya, jadi urutannya bebas. Fungsi juga bisa mengembalikan beberapa nilai sekaligus dengan memisahnya koma.',
    keywords: ['keyword', 'argumen bernama', 'return', 'banyak nilai'],
    parts: [
      {
        part: 'perkenalan(umur=17, nama="Budi")',
        role: 'Argumen bernama: menyebut parameter supaya urutannya bebas.',
      },
      {
        part: 'return lebar, tinggi',
        role: 'Mengembalikan dua nilai sekaligus, dipisah koma.',
      },
      {
        part: 'l, t = ukuran()',
        role: 'Menerima dua nilai kembalian lalu memasukkannya ke dua variabel.',
      },
    ],
    examples: [
      {
        title: 'Memanggil fungsi dengan argumen bernama dan menerima dua nilai kembalian.',
        codeLines: [
          {
            code: 'def perkenalan(nama, umur):',
            note: 'Fungsi butuh dua data: nama dan umur.',
          },
          {
            code: '    print(nama, "berumur", umur)',
            note: 'Tampilkan perkenalan memakai kedua parameter.',
          },
          {
            code: 'perkenalan(umur=17, nama="Budi")',
            note: 'Urutan dibalik tidak masalah karena memakai nama parameter.',
          },
          {
            code: 'def ukuran():',
            note: 'Fungsi ini bakal mengembalikan dua nilai.',
          },
          {
            code: '    lebar = 4',
            note: 'Nilai pertama yang mau dikembalikan.',
          },
          {
            code: '    tinggi = 3',
            note: 'Nilai kedua yang mau dikembalikan.',
          },
          {
            code: '    return lebar, tinggi',
            note: 'Kembalikan dua nilai sekaligus, dipisah koma.',
          },
          {
            code: 'l, t = ukuran()',
            note: 'Terima dua nilai kembalian langsung ke dua variabel.',
          },
          {
            code: 'print(l, t)',
            note: 'Tampilkan isi keduanya: 4 3.',
          },
        ],
        output: 'Budi berumur 17\n4 3',
      },
    ],
    practice: [
      {
        title: 'Fungsi potong dan sisa',
        goal: 'Bikin fungsi yang mengembalikan dua nilai: hasil bagi bulat dan sisa bagi.',
        steps: [
          'Buat file baru bernama bagi.py.',
          'Tulis def bagi(a, b): lalu di dalamnya return a // b, a % b.',
          'Di bawahnya tulis hasil, sisa = bagi(7, 2).',
          'Tampilkan keduanya dengan print("Hasil:", hasil, "Sisa:", sisa) lalu jalankan.',
        ],
        expect: 'Hasil: 3 Sisa: 1',
        extra:
          'panggil bagi dengan argumen bernama bagi(b=2, a=7), lalu buktikan hasilnya sama.',
      },
    ],
    cautions: [
      'Saat memakai argumen bernama, nama parameter harus sama persis; salah ketik nama bikin TypeError.',
      'Nilai kembalian dengan koma dianggap satu paket; kalau tidak ditangkap ke variabel, bentuknya jadi (4, 3).',
    ],
  },

  '5.4': {
    summary:
      'Variabel yang dibuat di dalam fungsi hanya hidup di dalam fungsi itu (lokal). Variabel di luar semua fungsi bisa dibaca dari dalam fungsi (global), tapi sebaiknya tidak diubah.',
    keywords: ['lokal', 'global', 'scope', 'variabel'],
    parts: [
      {
        part: 'def cek():',
        role: 'Blok fungsi; variabel di dalamnya ibarat ruangan tertutup.',
      },
      {
        part: '    pesan = "di dalam"',
        role: 'Variabel lokal: cuma ada selama fungsi ini berjalan.',
      },
      {
        part: 'pesan = "di luar"',
        role: 'Variabel global: ditulis di luar semua fungsi, bisa dibaca dari dalam.',
      },
      {
        part: 'print(pesan)',
        role: 'Di luar fungsi, yang terbaca adalah variabel global.',
      },
    ],
    examples: [
      {
        title: 'Membuktikan variabel lokal tidak bocor ke luar fungsi.',
        codeLines: [
          {
            code: 'pesan = "di luar"',
            note: 'Variabel global yang ditulis di luar semua fungsi.',
          },
          {
            code: 'def cek():',
            note: 'Buat fungsi bernama cek.',
          },
          {
            code: '    pesan = "di dalam"',
            note: 'Variabel lokal; namanya sama tapi ini variabel berbeda.',
          },
          {
            code: '    print(pesan)',
            note: 'Di dalam fungsi, yang terbaca adalah versi lokalnya.',
          },
          {
            code: 'cek()',
            note: 'Panggil fungsi; tampil "di dalam".',
          },
          {
            code: 'print(pesan)',
            note: 'Di luar fungsi, yang terbaca tetap "di luar".',
          },
        ],
        output: 'di dalam\ndi luar',
      },
    ],
    practice: [
      {
        title: 'Uji lokal dan global',
        goal: 'Bikin program yang menunjukkan variabel lokal dan global tidak saling menimpa.',
        steps: [
          'Buat file baru bernama scope.py.',
          'Buat variabel skor = 10 di luar fungsi.',
          'Tulis def naik(): dengan skor = 99 di dalamnya, lalu print(skor).',
          'Panggil naik() lalu print(skor) di luar fungsi; cocokkan dua barisnya.',
        ],
        expect: '99\n10',
        extra:
          'buat fungsi baru yang hanya berisi print(skor) tanpa membuat variabel sendiri; isinya tetap 10.',
      },
    ],
    cautions: [
      'Mengubah variabel global di dalam fungsi tanpa perintah khusus bikin Python membuat variabel lokal baru; nilai global tidak ikut berubah.',
      'Hindari memakai nama variabel yang sama di dalam dan di luar fungsi; hasilnya bisa membingungkan saat membaca kode.',
    ],
  },
}

/** Bagian 5: Memecah Kode Jadi Fungsi. */
export const section: SectionModule = {
  id: 5,
  title: 'Memecah Kode Jadi Fungsi',
  summary: 'Membungkus kode ke bagian kecil supaya rapi dan bisa dipakai lagi.',
  lessons: [
    {
      id: '5.1',
      slug: '5-1-membuat-dan-memanggil-fungsi',
      title: 'Membuat & Memanggil Fungsi',
      keywords: ['def', 'return', 'fungsi'],
    },
    {
      id: '5.2',
      slug: '5-2-parameter-dan-argumen',
      title: 'Mengirim Data ke Fungsi',
      keywords: ['parameter', 'argumen', 'default'],
    },
    {
      id: '5.3',
      slug: '5-3-argumen-bernama-return',
      title: 'Argumen Bernama & Mengembalikan Banyak Nilai',
      keywords: ['keyword', 'return'],
    },
    {
      id: '5.4',
      slug: '5-4-variabel-lokal-global',
      title: 'Wilayah Hidup Variabel',
      keywords: ['lokal', 'global', 'scope'],
    },
  ],
  content,
}
