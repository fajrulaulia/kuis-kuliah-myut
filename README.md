# Bank Soal Kuliah

Aplikasi latihan pribadi untuk mengerjakan soal pilihan ganda per mata kuliah. Pilih jawaban untuk melihat hasil benar atau salah, kunci jawaban, dan penjelasan.

## Menjalankan aplikasi

Pastikan Node.js dan npm sudah terpasang. Dari folder repository, jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal, biasanya `http://localhost:5173`.

Untuk membuat versi produksi:

```bash
npm run build
```

## Cara menggunakan

1. Di halaman **Bank Soal**, cari mata kuliah menggunakan kolom pencarian.
2. Pilih mata kuliah untuk membuka daftar soal.
3. Baca soal, lalu klik salah satu pilihan jawaban.
4. Hasil benar atau salah, jawaban yang benar, dan penjelasan akan tampil di bawah soal.
5. Gunakan **Reset nomor & jawaban** untuk mengacak ulang urutan soal dan menghapus jawaban yang tersimpan.

Urutan soal dan jawaban pilihan tersimpan di browser ini. Memuat ulang halaman tidak menghapusnya. Data tersimpan secara lokal melalui `localStorage`.

## Menambah mata kuliah atau soal

Daftar mata kuliah dimuat otomatis dari file JSON di `src/data/`. Tidak perlu mengubah kode aplikasi untuk mendaftarkan bank baru.

1. Buat file baru, misalnya `src/data/manajemen-proyek-si.json`.
2. Isi file dengan array soal mengikuti format berikut:

```json
[
  {
    "id": "manajemen-proyek-001",
    "topic": "Manajemen proyek",
    "question": "Apa tujuan utama membuat jadwal proyek?",
    "options": [
      "Menentukan urutan dan waktu aktivitas proyek",
      "Menghapus seluruh risiko proyek",
      "Menggantikan komunikasi dengan pemangku kepentingan",
      "Menjamin tidak ada perubahan ruang lingkup"
    ],
    "answerIndex": 0,
    "explanation": "Jadwal membantu mengatur urutan, durasi, dan waktu pelaksanaan aktivitas proyek.",
    "source": "Nama modul atau catatan, sesi atau halaman terkait"
  }
]
```

3. Simpan file. Nama file menjadi nama mata kuliah dan URL: `manajemen-proyek-si.json` akan tampil sebagai **Manajemen Proyek SI** pada `/manajemen-proyek-si`.
4. Untuk menambah soal ke mata kuliah yang sudah ada, tambahkan objek soal ke array di file mata kuliah tersebut. Jangan hapus soal lama.

### Arti field soal

| Field | Isi |
| --- | --- |
| `id` | ID unik dan stabil untuk soal dalam bank tersebut. |
| `topic` | Topik singkat soal. |
| `question` | Teks pertanyaan. |
| `options` | Daftar empat pilihan jawaban. |
| `answerIndex` | Indeks jawaban benar, dimulai dari 0: A = 0, B = 1, C = 2, D = 3. |
| `explanation` | Penjelasan jawaban benar yang ditampilkan setelah pilihan diklik. |
| `source` | Sumber materi yang mendasari soal dan pembahasan. |

Pastikan hanya ada satu jawaban terbaik, `answerIndex` sesuai dengan pilihan benar, ID tidak duplikat, dan JSON valid. Instruksi lengkap untuk pembuatan soal ada di [AGENTS.md](AGENTS.md).
