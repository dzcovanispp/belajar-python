export interface CheatItem {
  /** Contoh kode singkat. */
  code: string
  /** Keterangan satu baris. */
  note: string
}

export interface CheatGroup {
  sectionId: number
  items: CheatItem[]
}

/**
 * Contekan sintaks Python per bagian untuk CheatSheetPage.
 * Ditambah bertahap mengikuti bagian yang materinya sudah ditulis.
 */
export const cheatSheet: CheatGroup[] = [
  {
    sectionId: 1,
    items: [
      {
        code: 'print("Halo")',
        note: 'Menampilkan teks ke layar.',
      },
      {
        code: "print('Halo')",
        note: 'Kutip tunggal juga bisa dipakai untuk teks.',
      },
      {
        code: 'print("a", "b")',
        note: 'Menampilkan beberapa isi sekaligus, dipisah spasi.',
      },
      {
        code: '# catatan',
        note: 'Komentar; diabaikan oleh Python.',
      },
      {
        code: 'print("Halo")  # catatan',
        note: 'Perintah kiri tetap jalan; komentar kanan diabaikan.',
      },
      {
        code: 'if nilai >= 70:\n    print("Lulus")',
        note: 'Blok dimulai titik dua; baris dalamnya digeser 4 spasi.',
      },
    ],
  },
  {
    sectionId: 2,
    items: [
      {
        code: 'nama = "Budi"',
        note: 'Variabel teks (str); isinya pakai tanda kutip.',
      },
      {
        code: 'umur = 17',
        note: 'Variabel angka bulat (int).',
      },
      {
        code: 'tinggi = 165.5',
        note: 'Angka desimal (float); pakai titik, bukan koma.',
      },
      {
        code: 'lulus = True',
        note: 'Benar/salah (bool): isinya True atau False.',
      },
      {
        code: 'catatan = None',
        note: 'Nilai kosong; artinya belum ada isi.',
      },
      {
        code: 'umur_teks = "17"',
        note: 'Angka di antara kutip dianggap teks (str).',
      },
      {
        code: 'int("17")',
        note: 'Mengubah teks angka jadi angka bulat (int).',
      },
      {
        code: 'float("2.5")',
        note: 'Mengubah teks desimal jadi float.',
      },
      {
        code: 'str(17)',
        note: 'Mengubah angka jadi teks supaya bisa disambung.',
      },
      {
        code: 'type(umur)',
        note: 'Melihat tipe sebuah data, misal int.',
      },
      {
        code: 'nama = input("Nama: ")',
        note: 'Menunggu ketikan pengguna dan menyimpannya sebagai teks.',
      },
      {
        code: 'umur = int(input("Umur: "))',
        note: 'Input angka harus diubah dulu dengan int().',
      },
      {
        code: 'a + b',
        note: 'Tambah.',
      },
      {
        code: 'a - b',
        note: 'Kurang.',
      },
      {
        code: 'a * b',
        note: 'Kali.',
      },
      {
        code: 'a / b',
        note: 'Bagi biasa; hasilnya selalu desimal (float).',
      },
      {
        code: 'a // b',
        note: 'Bagi bulat; koma desimalnya dibuang.',
      },
      {
        code: 'a % b',
        note: 'Sisa bagi.',
      },
      {
        code: 'a ** b',
        note: 'Pangkat.',
      },
    ],
  },
  {
    sectionId: 3,
    items: [
      {
        code: 'a == b',
        note: 'Cek apakah dua nilai sama persis (bukan mengisi).',
      },
      {
        code: 'a != b',
        note: 'Cek apakah dua nilai berbeda.',
      },
      {
        code: 'a > b',
        note: 'Lebih dari.',
      },
      {
        code: 'a < b',
        note: 'Kurang dari.',
      },
      {
        code: 'a >= b',
        note: 'Minimal (lebih dari atau sama dengan).',
      },
      {
        code: 'a <= b',
        note: 'Maksimal (kurang dari atau sama dengan).',
      },
      {
        code: 'a >= 18 and b == True',
        note: 'DAN: True hanya kalau kedua sisi benar.',
      },
      {
        code: 'a < 18 or b == True',
        note: 'ATAU: True kalau salah satu sisi benar.',
      },
      {
        code: 'not lulus',
        note: 'Membalik nilai: True jadi False, False jadi True.',
      },
      {
        code: 'if nilai >= 80:\n    print("Bagus")\nelif nilai >= 60:\n    print("Lulus")\nelse:\n    print("Belum lulus")',
        note: 'if dicek dulu, lalu elif kalau salah, terakhir else kalau semua salah.',
      },
      {
        code: 'match hari:\n    case "Sabtu":\n        print("Libur")\n    case _:\n        print("Hari kerja")',
        note: 'Cocokkan nilai dengan case; case _ jadi cadangan (Python 3.10 ke atas).',
      },
    ],
  },
  {
    sectionId: 4,
    items: [
      {
        code: 'for i in range(3):\n    print(i)',
        note: 'Ulangi untuk i = 0, 1, 2.',
      },
      {
        code: 'range(1, 4)',
        note: 'Menghasilkan 1, 2, 3; berhenti sebelum angka kedua.',
      },
      {
        code: 'range(0, 10, 2)',
        note: 'Angka ketiga adalah langkah: 0, 2, 4, 6, 8.',
      },
      {
        code: 'range(3, 0, -1)',
        note: 'Hitungan mundur: 3, 2, 1.',
      },
      {
        code: 'while angka > 0:\n    angka = angka - 1',
        note: 'Ulangi selama syaratnya benar; ubah nilai supaya berhenti.',
      },
      {
        code: 'break',
        note: 'Berhenti dari loop sekarang juga.',
      },
      {
        code: 'continue',
        note: 'Lompati putaran ini, lanjut ke putaran berikutnya.',
      },
      {
        code: 'for i in range(3):\n    pass\nelse:\n    print("Selesai")',
        note: 'else di loop jalan hanya kalau loop selesai tanpa break.',
      },
      {
        code: 'for baris in range(3):\n    for kolom in range(3):\n        print("*", end="")\n    print()',
        note: 'Loop di dalam loop; end="" menahan pindah baris.',
      },
    ],
  },
  {
    sectionId: 5,
    items: [
      {
        code: 'def tambah(a, b):\n    return a + b',
        note: 'Membuat fungsi dengan dua parameter; return mengembalikan hasil.',
      },
      {
        code: 'hasil = tambah(2, 3)',
        note: 'Memanggil fungsi dan menyimpan hasilnya di variabel.',
      },
      {
        code: 'print(tambah(2, 3))',
        note: 'Memanggil fungsi langsung di dalam print.',
      },
      {
        code: 'def sapa(nama):\n    print("Halo", nama)',
        note: 'Parameter nama menerima data saat fungsi dipanggil.',
      },
      {
        code: 'def pangkat(angka, p=2):\n    return angka ** p',
        note: 'Parameter p punya nilai default 2; boleh tidak diisi.',
      },
      {
        code: 'sapa(nama="Budi")',
        note: 'Argumen bernama; urutan argumen jadi bebas.',
      },
      {
        code: 'def ukuran():\n    lebar = 4\n    tinggi = 3\n    return lebar, tinggi',
        note: 'Mengembalikan dua nilai sekaligus, dipisah koma.',
      },
      {
        code: 'l, t = ukuran()',
        note: 'Menerima dua nilai kembalian ke dua variabel.',
      },
      {
        code: 'def cek():\n    pesan = "lokal"\n    print(pesan)',
        note: 'Variabel di dalam fungsi hanya hidup di dalam fungsi itu.',
      },
    ],
  },
  {
    sectionId: 6,
    items: [
      {
        code: 'buah = ["apel", "jeruk"]',
        note: 'List ditulis di kurung siku; isinya bisa diubah.',
      },
      {
        code: 'buah[0]',
        note: 'Mengambil isi list; nomor index dimulai dari 0.',
      },
      {
        code: 'buah[-1]',
        note: 'Index negatif mengambil dari belakang; -1 berarti paling akhir.',
      },
      {
        code: 'len(buah)',
        note: 'Menghitung jumlah isi list.',
      },
      {
        code: 'buah.append("mangga")',
        note: 'Menambah isi baru ke paling akhir list.',
      },
      {
        code: 'buah.remove("apel")',
        note: 'Menghapus isi pertama yang cocok dengan teks itu.',
      },
      {
        code: 'buah.sort()',
        note: 'Mengurutkan list dari kecil ke besar (teks A ke Z).',
      },
      {
        code: 'buah[0:2]',
        note: 'Potongan index 0 sampai sebelum index 2.',
      },
      {
        code: 'koordinat = (4, 5)',
        note: 'tuple: isinya tetap, tidak bisa diganti setelah dibuat.',
      },
      {
        code: 'unik = {1, 2, 2, 3}',
        note: 'set: kumpulan data unik; angka dobel jadi satu.',
      },
      {
        code: 'siswa = {"Budi": 80}',
        note: 'dict: pasangan kunci dan nilai di dalam kurung kurawal.',
      },
      {
        code: 'siswa["Budi"]',
        note: 'Mengambil nilai berdasarkan kuncinya.',
      },
      {
        code: 'siswa.get("Dodi", 0)',
        note: 'Ambil nilai dengan aman; kalau kunci tidak ada, pakai nilai cadangan.',
      },
      {
        code: '[x * 2 for x in range(4)]',
        note: 'List comprehension: membuat list baru dalam satu baris.',
      },
      {
        code: '[x for x in range(6) if x % 2 == 0]',
        note: 'Comprehension dengan saringan if: hanya yang memenuhi syarat.',
      },
    ],
  },
  {
    sectionId: 7,
    items: [
      {
        code: 'teks.upper()',
        note: 'Mengubah semua huruf jadi kapital; lower() untuk huruf kecil.',
      },
      {
        code: 'teks.strip()',
        note: 'Membuang spasi berlebih di awal dan akhir teks.',
      },
      {
        code: 'teks.split()',
        note: 'Memotong teks jadi list kata.',
      },
      {
        code: '"-".join(kata)',
        note: 'Menyambung isi list jadi satu teks dengan pemisah "-".',
      },
      {
        code: 'teks.replace("A", "B")',
        note: 'Mengganti bagian teks A jadi B.',
      },
      {
        code: 'with open("catatan.txt", "w") as f:\n    f.write("Halo\\n")',
        note: 'Membuka file untuk ditulis; file ditutup otomatis setelah blok.',
      },
      {
        code: 'with open("catatan.txt", "r") as f:\n    isi = f.read()',
        note: 'Membuka file untuk dibaca lalu mengambil seluruh isinya.',
      },
      {
        code: 'try:\n    angka = int("5")\nexcept ValueError:\n    print("Bukan angka")',
        note: 'Coba jalankan blok try; kalau error ValueError, pindah ke except.',
      },
      {
        code: 'try:\n    angka = int("5")\nfinally:\n    print("Selesai")',
        note: 'Blok finally selalu dijalankan di akhir, error atau tidak.',
      },
      {
        code: 'import math',
        note: 'Mengambil seluruh modul math.',
      },
      {
        code: 'math.sqrt(16)',
        note: 'Memanggil fungsi dari modul yang diimpor, hasilnya 4.0.',
      },
      {
        code: 'from math import ceil',
        note: 'Mengambil satu fungsi saja supaya bisa dipanggil tanpa awalan math.',
      },
      {
        code: 'pip install nama_modul',
        note: 'Perintah di terminal untuk memasang modul tambahan.',
      },
    ],
  },
  {
    sectionId: 8,
    items: [
      {
        code: 'class Buku:\n    pass',
        note: 'Membuat cetakan (class); pass dipakai kalau isinya masih kosong.',
      },
      {
        code: 'buku_a = Buku()',
        note: 'Membuat object nyata dari cetakan class.',
      },
      {
        code: 'class Buku:\n    def __init__(self, judul):\n        self.judul = judul',
        note: '__init__ jalan otomatis saat object dibuat dan mengisi atribut.',
      },
      {
        code: 'buku_a.judul',
        note: 'Membaca atribut milik object lewat tanda titik.',
      },
      {
        code: 'def info(self):\n    print(self.judul)',
        note: 'Method: fungsi di dalam class; self wajib jadi parameter pertama.',
      },
      {
        code: 'buku_a.info()',
        note: 'Memanggil method lewat object, kurungnya tetap ditulis.',
      },
      {
        code: 'class Kucing(Hewan):\n    def suara(self):\n        print("Meong")',
        note: 'Pewarisan: Kucing ikut memakai semua isi class Hewan lalu menimpa method suara.',
      },
      {
        code: 'super().__init__(nama)',
        note: 'Memanggil __init__ milik class induk dari class turunan.',
      },
      {
        code: 'if __name__ == "__main__":\n    print("Jalan")',
        note: 'Isi blok ini cuma jalan kalau file dipanggil langsung.',
      },
      {
        code: 'python3 -m venv .venv',
        note: 'Perintah terminal membuat virtualenv untuk modul proyek.',
      },
      {
        code: 'pip freeze > requirements.txt',
        note: 'Menyimpan daftar modul terpasang ke requirements.txt.',
      },
    ],
  },
]
