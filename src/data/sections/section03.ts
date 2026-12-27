import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 3: Membuat Program Bisa Memilih.
 * Alur tiap materi: inti singkat -> bedah bagian kode -> contoh lengkap -> tugas praktik.
 */
const content: Record<string, LessonContent> = {
  '3.1': {
    summary:
      'Perbandingan mengecek hubungan dua nilai dan hasilnya True (benar) atau False (salah). Hasil itu yang dipakai program untuk memilih apa yang harus dilakukan.',
    keywords: ['perbandingan', 'operator', '==', '!=', 'boolean'],
    parts: [
      {
        part: '==',
        role: 'Cek apakah dua nilai sama persis; beda dengan = yang artinya mengisi.',
      },
      {
        part: '!=',
        role: 'Cek apakah dua nilai berbeda.',
      },
      {
        part: '>  <  >=  <=',
        role: 'Bandingkan besar-kecil: lebih dari, kurang dari, minimal, maksimal.',
      },
    ],
    examples: [
      {
        title: 'Mencetak hasil empat perbandingan: True artinya benar, False artinya salah.',
        codeLines: [
          {
            code: 'umur = 20',
            note: 'Simpan angka 20 di variabel umur.',
          },
          {
            code: 'print(umur == 20)',
            note: 'Cek apakah umur sama dengan 20; hasilnya True.',
          },
          {
            code: 'print(umur != 20)',
            note: 'Cek apakah umur tidak sama dengan 20; hasilnya False.',
          },
          {
            code: 'print(umur > 18)',
            note: 'Cek apakah umur lebih dari 18; hasilnya True.',
          },
          {
            code: 'print(umur <= 20)',
            note: 'Cek apakah umur kurang dari atau sama dengan 20; hasilnya True.',
          },
        ],
        output: 'True\nFalse\nTrue\nTrue',
      },
    ],
    practice: [
      {
        title: 'Uji bilangan genap',
        goal: 'Bikin program yang mengecek apakah sebuah angka habis dibagi 2.',
        steps: [
          'Buat file baru bernama cek_genap.py.',
          'Buat variabel angka = 14.',
          'Tampilkan hasil perbandingan angka % 2 == 0 dengan print().',
          'Ganti angka jadi 15, simpan, lalu jalankan lagi dan lihat hasilnya berubah.',
        ],
        expect: 'True',
        extra:
          'coba juga tampilkan angka > 10, angka != 0, dan angka <= 100 di baris terpisah.',
      },
    ],
    cautions: [
      'Satu tanda sama dengan (=) artinya mengisi, bukan membandingkan; untuk membandingkan selalu pakai ==.',
      'Python membedakan huruf besar-kecil: "Budi" == "budi" hasilnya False.',
    ],
  },

  '3.2': {
    summary:
      'Dua kondisi bisa digabung dengan and (DAN) dan or (ATAU). Kata not (BUKAN) membalik hasilnya: True jadi False, False jadi True.',
    keywords: ['and', 'or', 'not', 'logika', 'kondisi ganda'],
    parts: [
      {
        part: 'and',
        role: 'DAN: hasilnya True hanya kalau kedua sisinya benar.',
      },
      {
        part: 'or',
        role: 'ATAU: hasilnya True kalau salah satu sisinya benar.',
      },
      {
        part: 'not',
        role: 'BUKAN: membalik nilai; True jadi False, False jadi True.',
      },
    ],
    examples: [
      {
        title: 'Menggabungkan dua kondisi: umur cukup dan punya tiket.',
        codeLines: [
          {
            code: 'umur = 20',
            note: 'Simpan umur 20 di variabel umur.',
          },
          {
            code: 'punya_tiket = True',
            note: 'Variabel bool bernilai benar (punya tiket).',
          },
          {
            code: 'print(umur >= 18 and punya_tiket)',
            note: 'and butuh dua-duanya benar; di sini keduanya benar, jadi True.',
          },
          {
            code: 'print(umur < 18 or punya_tiket)',
            note: 'or cukup salah satu benar; punya_tiket benar, jadi True.',
          },
          {
            code: 'print(not punya_tiket)',
            note: 'not membalik nilai; punya_tiket True jadi False.',
          },
        ],
        output: 'True\nTrue\nFalse',
      },
    ],
    practice: [
      {
        title: 'Syarat masuk klub',
        goal: 'Bikin program yang mengecek syarat masuk: umur minimal 16 DAN punya kartu anggota.',
        steps: [
          'Buat file baru bernama syarat_klub.py.',
          'Buat variabel umur = 17 dan kartu = True.',
          'Tampilkan hasil umur >= 16 and kartu dengan print().',
          'Ganti kartu jadi False, simpan, lalu jalankan lagi dan lihat hasilnya.',
        ],
        expect: 'True',
        extra:
          'tambah satu baris yang mengecek umur < 16 or not kartu, lalu tebak dulu hasilnya sebelum dijalankan.',
      },
    ],
    cautions: [
      'Di Python pakai kata and, or, not; tanda && dan || dari bahasa lain tidak berlaku di sini.',
      'not dihitung lebih dulu daripada and dan or; pakai tanda kurung kalau ragu urutannya.',
    ],
  },

  '3.3': {
    summary:
      'if menjalankan blok kode hanya kalau kondisinya benar. Kalau salah, program mengecek elif berikutnya, lalu berhenti di else kalau semuanya salah.',
    keywords: ['if', 'elif', 'else', 'percabangan', 'kondisi'],
    parts: [
      {
        part: 'if syarat:',
        role: 'Blok ini jalan hanya kalau syaratnya benar; barisnya diakhiri titik dua.',
      },
      {
        part: 'elif syarat:',
        role: 'Dicek hanya kalau syarat di atasnya salah; bisa ditulis berkali-kali.',
      },
      {
        part: 'else:',
        role: 'Jalan kalau semua syarat di atasnya salah; tidak perlu syarat lagi.',
      },
    ],
    examples: [
      {
        title: 'Menentukan keterangan nilai dari angka: bagus, lulus, atau belum lulus.',
        codeLines: [
          {
            code: 'nilai = 75',
            note: 'Simpan angka 75 untuk diuji.',
          },
          {
            code: 'if nilai >= 80:',
            note: 'Kalau nilai 80 ke atas, jalankan blok ini; diakhiri titik dua.',
          },
          {
            code: '    print("Bagus")',
            note: 'Digeser 4 spasi; tampil hanya kalau syarat pertama benar.',
          },
          {
            code: 'elif nilai >= 60:',
            note: 'Kalau syarat pertama salah, program mengecek syarat kedua ini.',
          },
          {
            code: '    print("Lulus")',
            note: 'Untuk nilai 75, baris inilah yang tampil.',
          },
          {
            code: 'else:',
            note: 'Kalau semua syarat di atas salah, bagian ini yang jalan.',
          },
          {
            code: '    print("Belum lulus")',
            note: 'Tampil hanya kalau nilai di bawah 60.',
          },
        ],
        output: 'Lulus',
      },
    ],
    practice: [
      {
        title: 'Tentukan keterangan nilai',
        goal: 'Bikin program yang mengecek satu angka lalu menampilkan keterangannya.',
        steps: [
          'Buat file baru bernama nilai_huruf.py.',
          'Buat variabel nilai = 75.',
          'Tulis if nilai >= 80 untuk "Bagus", elif nilai >= 60 untuk "Lulus", else untuk "Belum lulus".',
          'Jalankan, lalu ganti nilai jadi 55 dan jalankan lagi.',
        ],
        expect: 'Lulus',
        extra:
          'ganti nilai jadi 95, lalu tambahkan cabang untuk nilai >= 90 di atas syarat 80 supaya tampil "Mantap".',
      },
    ],
    cautions: [
      'Urutkan if dari syarat paling ketat; kalau urutannya terbalik, cabang di bawahnya tidak pernah kena.',
      'Tulis elif, bukan else if; menulis else if bikin SyntaxError.',
    ],
  },

  '3.4': {
    summary:
      'match-case memilih satu cabang berdasarkan nilai yang dicocokkan. Cocok untuk pilihan tetap seperti nama hari atau nomor menu.',
    keywords: ['match', 'case', 'switch', 'python 3.10'],
    parts: [
      {
        part: 'match hari:',
        role: 'Mulai mencocokkan nilai variabel hari dengan pilihan di bawahnya.',
      },
      {
        part: 'case "Sabtu":',
        role: 'Jalan hanya kalau nilai yang dicocokkan sama dengan "Sabtu".',
      },
      {
        part: 'case _:',
        role: 'Cadangan untuk nilai lain yang tidak cocok dengan case mana pun.',
      },
    ],
    examples: [
      {
        title: 'Menebak status hari dari namanya pakai match-case.',
        codeLines: [
          {
            code: 'hari = "Senin"',
            note: 'Simpan nama hari yang mau dicek.',
          },
          {
            code: 'match hari:',
            note: 'Mulai mencocokkan isi variabel hari.',
          },
          {
            code: '    case "Sabtu":',
            note: 'Jalan kalau hari sama dengan "Sabtu"; diakhiri titik dua.',
          },
          {
            code: '        print("Libur")',
            note: 'Digeser 8 spasi karena ada di dalam case.',
          },
          {
            code: '    case "Minggu":',
            note: 'Pilihan kedua; dicek kalau case di atas tidak cocok.',
          },
          {
            code: '        print("Libur")',
            note: 'Sama seperti di atas, tapi khusus hari Minggu.',
          },
          {
            code: '    case _:',
            note: 'Cadangan: menangkap semua nilai lain yang belum cocok.',
          },
          {
            code: '        print("Hari kerja")',
            note: 'Untuk "Senin", baris inilah yang tampil.',
          },
        ],
        output: 'Hari kerja',
      },
    ],
    practice: [
      {
        title: 'Menu minuman sederhana',
        goal: 'Bikin program yang mencetak nama minuman sesuai nomor menu yang dipilih.',
        steps: [
          'Buat file baru bernama menu.py.',
          'Buat variabel pilihan = 2.',
          'Tulis match pilihan dengan case 1 untuk "Teh", case 2 untuk "Kopi", dan case _ untuk "Tidak tersedia".',
          'Jalankan, lalu ganti pilihan jadi 5 dan jalankan lagi.',
        ],
        expect: 'Kopi',
        extra:
          'ubah pilihan jadi ketikan pengguna dengan int(input("Pilih menu: ")), lalu coba pilih menu 1.',
      },
    ],
    cautions: [
      'match dan tiap case wajib diakhiri titik dua; isi di dalamnya digeser 4 spasi.',
      'case _ ditaruh paling bawah supaya jadi cadangan; kalau di atas, case lain tidak pernah kena.',
      'match-case hanya ada di Python 3.10 ke atas; di versi lama muncul SyntaxError.',
    ],
  },
}

/** Bagian 3: Membuat Program Bisa Memilih. */
export const section: SectionModule = {
  id: 3,
  title: 'Membuat Program Bisa Memilih',
  summary: 'Mengatur program agar melakukan hal berbeda sesuai kondisi.',
  lessons: [
    {
      id: '3.1',
      slug: '3-1-membandingkan-nilai',
      title: 'Membandingkan Nilai',
      keywords: ['perbandingan', 'operator'],
    },
    {
      id: '3.2',
      slug: '3-2-menggabungkan-kondisi',
      title: 'Menggabungkan Kondisi',
      keywords: ['and', 'or', 'not'],
    },
    {
      id: '3.3',
      slug: '3-3-if-elif-else',
      title: 'Percabangan if, elif, dan else',
      keywords: ['if', 'elif', 'else'],
    },
    {
      id: '3.4',
      slug: '3-4-match-case',
      title: 'Pilihan Cepat dengan match-case',
      keywords: ['match', 'case'],
    },
  ],
  content,
}
