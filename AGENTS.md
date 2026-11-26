# Petunjuk Bank Soal

## Aturan utama

Saat diminta membuat atau menambah soal, kerjakan **hanya file JSON di `src/data/`**. Jangan mengubah kode React, CSS, konfigurasi, atau berkas lain untuk menambahkan mata kuliah maupun soal.

- Setiap mata kuliah memiliki satu file bank soal: `src/data/<nama-mata-kuliah>.json`.
- Nama file menentukan nama mata kuliah dan URL. Contoh `etika-profesi.json` menjadi **Etika Profesi** pada `/etika-profesi`.
- Daftar mata kuliah dibuat otomatis dari semua file JSON di folder tersebut. File bank baru otomatis muncul di aplikasi.
- Jika file mata kuliah sudah ada, tambahkan soal ke array yang ada. Jangan menimpa atau menghapus soal lama.
- Jika file belum ada, buat file JSON baru berisi array soal.

## Struktur JSON

File harus berupa **array JSON**. Setiap elemen adalah satu soal dan harus memiliki field berikut:

| Field | Tipe | Aturan |
| --- | --- | --- |
| `id` | string | ID unik dan stabil dalam bank tersebut, misalnya `etika-016`. |
| `topic` | string | Nama topik singkat, misalnya `Prinsip etika`. |
| `question` | string | Pertanyaan atau kasus yang jelas dan hanya menanyakan satu hal utama. |
| `options` | array string | Empat pilihan jawaban. Buat satu jawaban benar dan tiga pengecoh yang masuk akal. |
| `answerIndex` | integer | Indeks jawaban benar, dimulai dari **0**: A = 0, B = 1, C = 2, D = 3. |
| `explanation` | string | Penjelasan mengapa jawaban benar. Jika berguna, jelaskan inti kesalahan pilihan yang paling menggoda. |
| `source` | string | Asal materi, halaman, sesi, atau referensi yang mendasari jawaban. Jangan mengarang sumber. |

Contoh satu soal:

```json
[
  {
    "id": "etika-016",
    "topic": "Prinsip etika",
    "question": "Profesional mengakui kesalahan kerja dan membantu memperbaiki dampaknya. Prinsip apa yang diterapkan?",
    "options": [
      "Otonomi",
      "Tanggung jawab",
      "Prestise profesi",
      "Asosiasi profesional"
    ],
    "answerIndex": 1,
    "explanation": "Tanggung jawab mencakup kesediaan mengakui pekerjaan dan konsekuensinya serta ikut menangani dampak yang timbul.",
    "source": "Catatan Etika Profesi, Sesi 3"
  }
]
```

## Kualitas dan pemeriksaan

- Dasarkan soal dan kunci pada materi akademik yang tersedia atau sumber yang diberikan pengguna.
- Pastikan hanya ada satu jawaban terbaik dan `answerIndex` menunjuk ke pilihan tersebut.
- Hindari soal ambigu, pilihan yang saling tumpang tindih, dan pengecoh yang jelas tidak masuk akal.
- Pertahankan bahasa Indonesia yang mudah dibaca; istilah asing boleh digunakan jika memang bagian dari materi.
- Pastikan JSON valid, koma dan tanda kutip benar, ID tidak duplikat, serta indeks jawaban berada di antara 0 dan 3.
- Jangan menambahkan komentar atau teks lain di dalam file JSON.
