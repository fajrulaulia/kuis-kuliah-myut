# Kisi-kisi dan latihan esai Pengantar Sains Data (STDA4101)

Latihan untuk ujian Minggu, 29 November 2026. Berisi 45 pertanyaan utama dan 5 pertanyaan tambahan beserta pembahasan orisinal yang disusun dari catatan Akademik, bukan naskah atau kisi-kisi resmi ujian. Coba jawab dulu dengan kata-kata sendiri, lalu gunakan pembahasan untuk memeriksa konsep dan langkah.

## Peta materi dari Akademik

| Sumber | Pokok bahasan | Nomor |
| --- | --- | --- |
| Diskusi 1 | masalah, pengumpulan, penyiapan, analisis, storytelling, peluncuran | 1–4 |
| Diskusi 2 | transaksi e-wallet dan skala pengukuran | 5–6 |
| Tugas 3 dan lembar jawaban | deskriptif, pemusatan, penyebaran, distribusi, histogram, sampel dan kesalahan data | 7–17 |
| Diskusi 4 | visualisasi strategi pemasaran | 18–20 |
| Tugas 5 dan lembar jawaban | hipotesis dan uji t satu sampel pada anggaran pemasaran | 21–25 |
| Diskusi 6 dan lembar jawaban | ML, regresi, klasifikasi, clustering, evaluasi dan AI | 26–38 |
| Tugas 7 | vector space model, bobot biner, deskripsi teks | 39–42 |
| Diskusi 8 | data citra dan perikanan | 43–44 |
| Materi visualisasi dan etika | ketidakpastian, etika dan komunikasi hasil | 45–50 |

Katalog resmi UT menjelaskan bahwa mata kuliah meliputi data tabular, teks dan citra dengan pendekatan statistika, visualisasi dan machine learning, serta pengenalan big data. [Katalog Perpustakaan UT](https://pustaka.ut.ac.id/lib/stda4101-pengantar-sains-data/). [Soalut](https://soalut.com/soal-ut-stda4101-pengantar-sains-data/) adalah contoh bank soal pihak ketiga; keaslian dan kesesuaiannya dengan ujian ini tidak terverifikasi. Pertanyaan di bawah dibuat sendiri dari bahan belajar, bukan disalin dari situs tersebut.

## A. Dasar sains data dan skala pengukuran

### 1. Apa yang dimaksud insight data? Jelaskan tahapan memperolehnya.

**Pembahasan:** Insight adalah pemahaman bermakna dari analisis yang membantu menjawab masalah atau mengambil keputusan. Mulailah dengan mendefinisikan masalah dan pertanyaan; kumpulkan data yang relevan; eksplorasi dan bersihkan data; lakukan analisis atau pemodelan; sampaikan temuan lewat storytelling; lalu terapkan atau luncurkan hasil dan pantau dampaknya. Tahapan dapat diulang ketika ditemukan masalah kualitas data atau pertanyaan baru. **Sumber:** Diskusi 1.

### 2. Berikan contoh proses insight untuk meningkatkan pendaftaran perguruan tinggi.

**Pembahasan:** Rumuskan pertanyaan, misalnya kanal mana yang menghasilkan pendaftar per biaya. Kumpulkan biaya dan jumlah pendaftar menurut kanal dan periode; periksa duplikasi, data hilang, dan kesamaan periode. Hitung pendaftar per biaya dan visualisasikan. Sampaikan hasil serta keterbatasan atribusi; uji strategi pada periode berikutnya. Hubungan yang terlihat belum otomatis membuktikan sebuah kanal menyebabkan pendaftaran. **Sumber:** Diskusi 1 dan 4.

### 3. Bedakan data, informasi, dan insight menggunakan contoh pemasaran.

**Pembahasan:** Data adalah catatan mentah, misalnya biaya promosi dan jumlah pendaftar tiap bulan. Informasi adalah data yang telah diringkas, misalnya rata-rata pendaftar per bulan. Insight adalah pemahaman yang berguna untuk keputusan, misalnya kanal tertentu memiliki biaya per pendaftar lebih rendah pada periode yang diamati. Kesimpulan perlu mempertimbangkan kualitas dan konteks data. **Sumber:** Diskusi 1 dan 4.

### 4. Mengapa pembersihan dan storytelling diperlukan?

**Pembahasan:** Pembersihan meninjau duplikasi, data hilang, format, dan nilai yang tidak wajar agar analisis tidak menyesatkan. Storytelling menyajikan pertanyaan, bukti, temuan, keterbatasan, dan tindakan yang mungkin kepada pembaca. Grafik saja tidak cukup jika satuan atau konteksnya tidak dijelaskan. **Sumber:** Diskusi 1.

### 5. Nominal top up dibagi kecil, sedang, dan besar. Apa skala datanya?

**Pembahasan:** Kategori tersebut **ordinal** karena memiliki urutan kecil < sedang < besar. Kategori tidak menunjukkan jarak yang sama antara kelompok. Nominal rupiah sebelum dikelompokkan merupakan data kuantitatif rasio karena memiliki nol yang bermakna dan perbandingan nilai bermakna. Pastikan batas 1 juta dan 5 juta ditetapkan tegas agar kategori tidak tumpang tindih. **Sumber:** Diskusi 2.

### 6. Bedakan nominal, ordinal, interval, dan rasio beserta contoh.

**Pembahasan:** Nominal adalah kategori tanpa urutan, seperti jenis dompet digital. Ordinal memiliki urutan, seperti kecil/sedang/besar. Interval memiliki jarak bermakna tetapi nol bukan ketiadaan mutlak, seperti suhu Celsius. Rasio memiliki nol bermakna, seperti jumlah transaksi atau rupiah. Operasi yang masuk akal bergantung pada skala datanya. **Sumber:** Diskusi 2, skala pengukuran.

## B. Statistika deskriptif dan visualisasi

### 7. Bedakan statistika deskriptif dan inferensial.

**Pembahasan:** Deskriptif merangkum data yang diamati, misalnya mean dan histogram 100 anggaran. Inferensial menggunakan data sampel untuk menarik kesimpulan tentang populasi dengan ketidakpastian, misalnya menguji apakah rata-rata populasi melebihi 100 juta. Kesimpulan populasi bergantung pada desain pengambilan sampel dan asumsi analisis. **Sumber:** Tugas 3 dan 5.

### 8. Hitung mean, median, dan modus data 2, 3, 3, 4, 8.

**Pembahasan:** Data sudah terurut dan jumlahnya 5. Mean = (2 + 3 + 3 + 4 + 8) / 5 = **4**. Median adalah nilai ke-3, yaitu **3**. Modus adalah nilai paling sering muncul, yaitu **3**. Nilai 8 menarik mean ke atas. **Sumber:** Tugas 3, ukuran pemusatan.

### 9. Hitung median data 3, 5, 7, 11.

**Pembahasan:** Karena n = 4, ambil dua nilai tengah (posisi 2 dan 3): 5 dan 7. Median = (5 + 7) / 2 = **6**. Data harus diurutkan sebelum mencari posisi tengah. **Sumber:** Tugas 3, median.

### 10. Apa perbedaan mean dan median ketika ada nilai ekstrem?

**Pembahasan:** Mean memakai seluruh nilai sehingga sensitif terhadap nilai ekstrem. Median bergantung pada posisi tengah dan biasanya lebih tahan terhadap nilai yang sangat besar atau kecil. Bandingkan keduanya dan periksa distribusi sebelum memilih ringkasan. Nilai ekstrem yang valid tidak otomatis boleh dihapus. **Sumber:** Tugas 3, mean, median, dan distribusi.

### 11. Apa arti multimodal? Berikan contoh.

**Pembahasan:** Multimodal berarti ada beberapa nilai dengan frekuensi tertinggi yang sama. Pada data 1, 1, 2, 3, 3, modusnya 1 dan 3. Lembar jawaban anggaran mencatat modus 53, 97, 149, dan 159 juta; semuanya harus dibaca bersama frekuensi dan sebaran, bukan disimpulkan sebagai rata-rata. **Sumber:** Tugas 3 dan lembar jawaban.

### 12. Hitung range anggaran minimum 51 dan maksimum 199 juta rupiah.

**Pembahasan:** Range = maksimum − minimum = 199 − 51 = **148 juta rupiah**. Range mudah dihitung tetapi hanya memakai dua nilai ujung, sehingga sensitif terhadap nilai ekstrem. **Sumber:** Lembar jawaban Tugas 3.

### 13. Hitung varians sampel dan simpangan baku sampel data 2, 4, 6.

**Pembahasan:** Mean = (2 + 4 + 6)/3 = 4. Selisih dari mean: −2, 0, 2; kuadratnya 4, 0, 4 dan jumlahnya 8. Varians sampel memakai pembagi n−1: s² = 8/(3−1) = **4**. Simpangan baku sampel s = √4 = **2**. Varians memakai satuan kuadrat, simpangan baku kembali ke satuan data. **Sumber:** Tugas 3, varians dan deviasi standar.

### 14. Mengapa varians populasi dan varians sampel dapat berbeda?

**Pembahasan:** Varians populasi menghitung jumlah kuadrat selisih dari rata-rata populasi lalu membaginya dengan N. Varians sampel yang biasa digunakan untuk memperkirakan varians populasi membagi jumlah kuadrat selisih dari rata-rata sampel dengan n−1. Penggunaan pembagi harus sesuai tujuan; pada dataset Anda catatan deskriptif memakai simpangan baku sekitar 41,64, sedangkan uji t memakai simpangan baku sampel 41,8469. **Sumber:** Tugas 3 dan 5.

### 15. Apa kegunaan histogram dan bagaimana membacanya?

**Pembahasan:** Histogram menunjukkan distribusi satu variabel numerik dengan mengelompokkan nilai dalam interval. Sumbu mendatar adalah interval nilai dan sumbu tegak frekuensi. Amati konsentrasi, bentuk, rentang, celah, serta kemungkinan nilai ekstrem; ukuran interval dapat mengubah penampilan. Pada catatan Anda, kelompok sekitar 139,8–154,6 juta berisi 15 observasi. **Sumber:** Tugas 3 dan lembar jawaban.

### 16. Mengapa mean saja tidak cukup menggambarkan data?

**Pembahasan:** Dua kelompok dapat memiliki mean sama tetapi penyebaran dan bentuk distribusi berbeda. Misalnya 4, 4, 4 dan 1, 4, 7 sama-sama memiliki mean 4, tetapi range masing-masing 0 dan 6. Tambahkan median, rentang, simpangan baku, dan visualisasi sesuai pertanyaan. **Sumber:** Tugas 3, hubungan pemusatan dan penyebaran.

### 17. Bedakan eksplorasi univariat dan multivariat.

**Pembahasan:** Univariat menelaah satu variabel, misalnya distribusi anggaran pemasaran dengan mean dan histogram. Multivariat menelaah beberapa variabel atau hubungannya, misalnya anggaran, kunjungan, dan pendaftar. Keduanya dapat dipakai berurutan: pahami variabel satu per satu, kemudian analisis hubungannya. **Sumber:** Tugas 3, eksplorasi univariat dan multivariat.

### 18. Grafik apa yang cocok membandingkan efektivitas iklan digital, baliho, dan spanduk?

**Pembahasan:** Grafik batang cocok untuk membandingkan satu ukuran yang konsisten antar kategori, misalnya pendaftar per juta rupiah pada periode yang sama. Labeli sumbu, satuan, periode, dan sumber. Pengukuran harus memakai definisi dan cara atribusi yang sama; batang tertinggi tidak dengan sendirinya membuktikan sebab-akibat. **Sumber:** Diskusi 4.

### 19. Kapan grafik garis dan scatter plot digunakan?

**Pembahasan:** Grafik garis cocok untuk melihat perubahan dari waktu ke waktu, misalnya pendaftar per bulan. Scatter plot memperlihatkan hubungan dua variabel numerik, misalnya anggaran dan jumlah pendaftar; setiap titik mewakili satu observasi. Periksa pencilan dan pola, serta hindari menyatakan korelasi sebagai kausalitas. **Sumber:** Diskusi 4 dan materi visualisasi hubungan variabel.

### 20. Bedakan probability sampling dan non-probability sampling.

**Pembahasan:** Pada probability sampling, peluang pemilihan setiap unit diketahui dan dapat digunakan dalam inferensi desain sampel; contoh acak sederhana. Pada non-probability sampling, peluang tersebut tidak diketahui; contoh responden yang dipilih karena mudah dijangkau. Cara pemilihan memengaruhi bias dan batas generalisasi. **Sumber:** Tugas 3, sampling.

## C. Uji hipotesis pada data anggaran pemasaran

### 21. Rumuskan hipotesis untuk menguji apakah rata-rata populasi melebihi 100 juta.

**Pembahasan:** Definisikan μ sebagai rata-rata anggaran populasi dalam juta rupiah. Hipotesis nol **H₀: μ ≤ 100**; hipotesis alternatif **H₁: μ > 100**. Karena alternatif menyatakan lebih besar, gunakan uji satu sisi kanan. Perhitungan dilakukan pada batas H₀, yaitu μ₀ = 100. **Sumber:** Tugas 5, soal 1.

### 22. Kapan uji t satu sampel digunakan dalam soal tersebut?

**Pembahasan:** Gunakan uji t satu sampel untuk menguji rata-rata satu populasi terhadap nilai acuan ketika simpangan baku populasi tidak diketahui dan diperkirakan dari sampel. Perhatikan independensi pengamatan, cara sampling, dan kecukupan asumsi distribusi; n = 100 tidak dengan sendirinya memperbaiki sampel yang bias. **Sumber:** Tugas 5 dan lembar jawaban.

### 23. Hitung statistik uji t dari catatan tugas Anda.

**Pembahasan:** Diketahui n = 100, rata-rata sampel x̄ = 127,16, s = 41,8469, dan μ₀ = 100 juta. Rumusnya:

```text
t = (x̄ − μ₀) / (s / √n)
  = (127,16 − 100) / (41,8469 / √100)
  = 27,16 / 4,18469
  ≈ 6,4903
```

Angka 4,18469 merupakan standard error, bukan simpangan baku sampel. **Sumber:** Tugas 5, soal 2.

### 24. Tentukan keputusan pada α = 5% berdasarkan nilai kritis.

**Pembahasan:** Derajat kebebasan df = n − 1 = 99. Untuk uji sisi kanan pada α = 0,05, catatan memperoleh t kritis ≈ 1,6604. Aturan: tolak H₀ bila t > 1,6604. Karena 6,4903 > 1,6604, **tolak H₀**. Artinya, pada asumsi uji dan desain sampel yang layak, terdapat bukti statistik bahwa rata-rata populasi lebih dari 100 juta. **Sumber:** Tugas 5, soal 3–4.

### 25. Apa arti taraf signifikansi dan p-value? Apa kesalahan umum dalam kesimpulan?

**Pembahasan:** α = 0,05 adalah batas risiko kesalahan jenis I yang ditetapkan sebelum pengujian: menolak H₀ padahal H₀ benar, dalam kerangka pengujian. P-value adalah probabilitas memperoleh statistik setidaknya se-ekstrem hasil yang diamati jika model H₀ dan asumsi uji benar. P-value bukan probabilitas bahwa H₀ benar. Gagal menolak H₀ juga bukan bukti bahwa H₀ pasti benar. **Sumber:** Tugas 3, uji hipotesis; Tugas 5.

## D. Machine learning dan kecerdasan buatan

### 26. Jelaskan hubungan AI, machine learning, dan deep learning.

**Pembahasan:** AI adalah bidang yang membangun sistem untuk tugas yang memerlukan kemampuan seperti pengenalan, keputusan, atau perencanaan. Machine learning adalah bagian AI yang mempelajari pola dari data. Deep learning adalah bagian ML yang menggunakan jaringan saraf berlapis. Tidak semua AI menggunakan ML, dan tidak semua ML menggunakan deep learning. **Sumber:** Diskusi 6, bagian I dan IX.

### 27. Bedakan fitur dan label.

**Pembahasan:** Fitur adalah masukan yang digunakan model, misalnya curah hujan dan suhu. Label atau target adalah keluaran yang ingin diprediksi, misalnya luas lahan terbakar. Pilih fitur yang tersedia saat prediksi dan hindari kebocoran informasi dari masa depan. **Sumber:** Diskusi 6, data, feature, dan label.

### 28. Bedakan supervised, unsupervised, dan semi-supervised learning.

**Pembahasan:** Supervised belajar dari data berlabel, seperti contoh kelulusan dengan status diketahui. Unsupervised mencari struktur dalam data tanpa label, seperti kelompok kebiasaan belajar. Semi-supervised memanfaatkan sedikit data berlabel bersama data tanpa label. Pilihan metode mengikuti pertanyaan dan jenis data. **Sumber:** Diskusi 6, bagian II, V, dan VII.

### 29. Bedakan regresi dan klasifikasi dengan contoh.

**Pembahasan:** Regresi memprediksi nilai numerik, misalnya luas lahan terbakar. Klasifikasi memprediksi kategori, misalnya risiko tinggi atau rendah. Logistic regression meskipun namanya mengandung regresi lazim digunakan untuk klasifikasi probabilitas kelas. **Sumber:** Diskusi 6, bagian III–IV.

### 30. Hitung prediksi regresi linear sederhana ŷ = 5 + 2x jika x = 4.

**Pembahasan:** Masukkan nilai x ke persamaan: ŷ = 5 + 2(4) = 5 + 8 = **13**. Intersep 5 adalah prediksi pada x = 0; koefisien 2 adalah perubahan prediksi untuk kenaikan satu satuan x, pada model ini. Maknanya harus ditafsirkan sesuai satuan dan cakupan data. **Sumber:** Diskusi 6, regresi linear sederhana.

### 31. Apakah regresi dapat digunakan bila hubungan hujan, suhu, dan luas lahan terbakar belum diketahui?

**Pembahasan:** Dapat, dengan mengumpulkan data dan mengeksplorasi pola terlebih dahulu. Regresi linear berganda dapat menjadi model awal jika bentuk linear layak; decision tree regression dapat memodelkan hubungan yang lebih kompleks. Pisahkan data uji dan bandingkan performa serta asumsi. Model tetap perlu diuji dan korelasi tidak otomatis menunjukkan sebab-akibat. **Sumber:** Lembar Jawaban Diskusi 6.

### 32. Jelaskan cara kerja KNN untuk klasifikasi.

**Pembahasan:** Tentukan k, hitung jarak dari data baru ke data latih, pilih k tetangga terdekat, lalu gunakan mayoritas labelnya. Contoh k = 3 dengan label A, A, B menghasilkan prediksi A. Skala fitur dan pilihan k memengaruhi jarak dan hasil, sehingga perlu dievaluasi. **Sumber:** Diskusi 6, K-Nearest Neighbors.

### 33. Apa perbedaan decision tree dan random forest?

**Pembahasan:** Decision tree memecah data menjadi cabang berdasarkan aturan; hasilnya relatif mudah dijelaskan tetapi dapat overfit. Random forest menggabungkan banyak pohon yang dibangun dengan variasi data dan fitur, lalu menggabungkan prediksi. Gabungan dapat mengurangi varians, tetapi biasanya kurang mudah dijelaskan daripada satu pohon. **Sumber:** Diskusi 6, regresi dan klasifikasi.

### 34. Apa tujuan clustering? Bagaimana ide dasar K-means?

**Pembahasan:** Clustering mengelompokkan data berdasarkan kemiripan tanpa label kelas yang sudah tersedia, misalnya segmentasi kebiasaan belajar. K-means memilih k pusat, menempatkan titik ke pusat terdekat, menghitung ulang pusat, dan mengulang sampai berhenti. Hasil dipengaruhi skala fitur, pemilihan k, dan inisialisasi. **Sumber:** Diskusi 6, bagian V.

### 35. Mengapa data dibagi menjadi data latih dan data uji?

**Pembahasan:** Data latih digunakan membangun model; data uji yang disisihkan digunakan memperkirakan kinerja pada data baru. Pemilihan model atau penyetelan dilakukan memakai data validasi atau cross-validation, bukan berulang kali menggunakan data uji. Pembersihan atau normalisasi yang belajar parameter juga harus dipelajari dari data latih untuk mencegah kebocoran. **Sumber:** Diskusi 6, persiapan dan evaluasi model.

### 36. Hitung accuracy, precision, dan recall: TP = 8, FP = 2, FN = 4, TN = 6.

**Pembahasan:** Total = 8 + 2 + 4 + 6 = 20. Accuracy = (TP + TN)/total = (8 + 6)/20 = **70%**. Precision = TP/(TP + FP) = 8/10 = **80%**. Recall = TP/(TP + FN) = 8/12 ≈ **66,67%**. Precision menjawab ketepatan prediksi positif; recall menjawab proporsi positif sebenarnya yang berhasil ditemukan. **Sumber:** Diskusi 6, evaluasi model.

### 37. Hitung MSE jika nilai aktual 2, 4, 6 dan prediksi 3, 4, 4.

**Pembahasan:** Galat prediksi − aktual adalah 1, 0, −2; kuadratnya 1, 0, 4. MSE = (1 + 0 + 4)/3 = **5/3 ≈ 1,67** dalam satuan kuadrat target. Semakin rendah MSE pada data uji yang sama, semakin kecil rata-rata kuadrat galat. **Sumber:** Diskusi 6, Mean Squared Error.

### 38. Bedakan overfitting dan underfitting.

**Pembahasan:** Underfitting terjadi ketika model terlalu sederhana dan gagal menangkap pola penting; kinerja latih dan uji dapat sama-sama buruk. Overfitting terjadi ketika model terlalu mengikuti data latih sehingga kinerja pada data baru memburuk. Gunakan evaluasi terpisah, cross-validation, penyederhanaan atau regularisasi, dan data yang relevan sesuai penyebab. **Sumber:** Diskusi 6, evaluasi dan kualitas model.

## E. Data teks dan citra

### 39. Apa itu Vector Space Model dan bagaimana menentukan dimensinya?

**Pembahasan:** VSM merepresentasikan setiap dokumen sebagai vektor angka dalam ruang dengan dimensi bersama. Buat aturan tokenisasi, kumpulkan kosakata unik, lalu tetapkan satu dimensi per istilah. Pada tugas Anda, tanpa stemming dan tanpa penghapusan stopword, tiga dokumen berisi 22 kemunculan kata dan **17 kata unik**, sehingga setiap vektor memiliki 17 komponen. “Sejumlah” dan “jumlah” diperlakukan sebagai kata berbeda. **Sumber:** Tugas 7, soal 1.

### 40. Susun vektor biner dari tiga dokumen pada tugas Anda.

**Pembahasan:** Gunakan urutan kosakata: sejumlah, besar, penduduk, bekerja, sebagai, nelayan, pemerintah, mendata, jumlah, untuk, program, bantuan, sosial, peningkatan, di, kota, kerawanan. Beri nilai 1 jika kata muncul dan 0 jika tidak:

```text
d1 = (1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0)
d2 = (0,0,1,0,0,0,1,1,1,1,1,1,1,0,0,0,0)
d3 = (0,1,1,0,0,0,0,0,1,0,0,0,1,1,1,1,1)
```

Matriks dokumen-kata berukuran **3 × 17**. Urutan kosakata boleh berbeda bila konsisten untuk semua dokumen. **Sumber:** Tugas 7, soal 2.

### 41. Apa perbedaan bobot biner dan frekuensi kata?

**Pembahasan:** Bobot biner hanya mencatat keberadaan: satu kali atau lima kali dalam dokumen sama-sama bernilai 1. Frekuensi menghitung banyak kemunculan. Pada tiga dokumen tugas Anda, “penduduk” muncul di setiap dokumen, sehingga bobot binernya (1,1,1) dan frekuensi keseluruhannya 3. **Sumber:** Tugas 7, tabel bobot dan frekuensi.

### 42. Hitung rata-rata panjang dokumen dan persentase kata unik pada tugas teks.

**Pembahasan:** Panjang dokumen adalah 6, 8, dan 8 kata. Rata-rata = (6 + 8 + 8)/3 = 22/3 ≈ **7,33 kata**; median = **8**. Perbandingan kosakata unik terhadap seluruh kemunculan = (17/22) × 100% ≈ **77,27%**. Hasil mengikuti tokenisasi dalam tugas dan bukan persentase dokumen unik. **Sumber:** Tugas 7, analisis deskriptif.

### 43. Apa yang dimaksud data citra dan bagaimana contohnya di perikanan?

**Pembahasan:** Data citra merepresentasikan informasi visual dalam piksel. Pada contoh diskusi, kamera bawah air dan computer vision digunakan untuk memantau ikan, seperti pertumbuhan, perilaku makan, dan indikasi kondisi kesehatan. Informasi tersebut dapat membantu pengelola mengambil keputusan, tetapi kualitas gambar dan kondisi air memengaruhi hasil. **Sumber:** Diskusi 8, contoh Tidal.

### 44. Sebutkan manfaat dan keterbatasan analisis citra untuk budidaya ikan.

**Pembahasan:** Manfaatnya meliputi pemantauan lebih rutin, estimasi biomassa, dan dukungan identifikasi kondisi yang memerlukan pemeriksaan. Keterbatasannya meliputi pencahayaan, kekeruhan, kualitas kamera, biaya, dan kesalahan model. Hasil otomatis sebaiknya ditinjau dalam konteks lapangan dan tidak dianggap selalu benar. **Sumber:** Diskusi 8.

## F. Etika, ketidakpastian, dan interpretasi

### 45. Bagaimana menyampaikan hasil analisis secara etis dan bertanggung jawab?

**Pembahasan:** Jelaskan sumber data, metode, satuan, keterbatasan sampel, ketidakpastian, dan keputusan pembersihan. Gunakan grafik yang tidak menyesatkan dan lindungi informasi pribadi sesuai kebutuhan. Jika data hanya menunjukkan hubungan, katakan “berkaitan” dan hindari mengklaim sebab-akibat tanpa rancangan yang mendukung. Model juga perlu diperiksa potensi bias serta dampaknya pada pihak yang dianalisis. **Sumber:** materi visualisasi, ketidakpastian dan etika; Diskusi 6.

## G. Tambahan dari materi PDF

### 46. Apa perbedaan data numerik diskrit dan kontinu?

**Pembahasan:** Data diskrit berasal dari hitungan, misalnya jumlah mahasiswa 0, 1, 2, dan seterusnya. Data kontinu diperoleh dari pengukuran dan dapat mengambil nilai pada suatu rentang, misalnya waktu atau tinggi badan. Pilihan grafik dan teknik analisis disesuaikan dengan tipe data dan pertanyaan. **Sumber:** PDF 5.1 Data Tabular dan Numerik, hlm. 4; PDF 5.2 Analisis Data Numerik, hlm. 3.

### 47. Hitung trirata jika kuartil bawah 4, median 6, dan kuartil atas 10.

**Pembahasan:** Rumus trirata adalah (Q1 + 2 × median + Q3)/4. Substitusi: (4 + 2 × 6 + 10)/4 = 26/4 = **6,5**. Trirata merangkum pusat distribusi dengan memberi bobot dua kali pada median. Nilai kuartil sendiri dapat bergantung pada metode perhitungan yang ditetapkan. **Sumber:** PDF 5.3 Statistik Deskriptif, hlm. 5.

### 48. Apa fungsi boxplot dan apa makna skewness?

**Pembahasan:** Boxplot merangkum median, kuartil, dan penyebaran serta membantu menandai nilai yang mungkin ekstrem berdasarkan aturan yang dipilih. Skewness menggambarkan kemencengan distribusi: ekor panjang ke kanan disebut kemencengan positif dan ke kiri negatif. Plot dan ukuran statistik perlu ditinjau bersama; data simetris belum tentu berdistribusi normal. **Sumber:** PDF 5.2 Analisis Data Numerik, hlm. 7; PDF 5.3 Statistik Deskriptif, hlm. 8.

### 49. Apa yang ditunjukkan kurva ROC dan AUROC?

**Pembahasan:** ROC menggambarkan true positive rate atau recall terhadap false positive rate pada berbagai ambang klasifikasi. AUROC adalah luas di bawah kurva tersebut dan merangkum kemampuan model mengurutkan kasus positif di atas kasus negatif; nilai lebih tinggi menunjukkan pemisahan yang lebih baik dalam konteks tersebut. AUROC tidak menentukan ambang keputusan terbaik dan perlu dilengkapi metrik yang sesuai dampak kesalahan. **Sumber:** PDF Ketidakpastian, Etika dan Estetika Data, hlm. 7–8.

### 50. Bagaimana ketidakpastian dan lisensi memengaruhi penyajian data?

**Pembahasan:** Identifikasi sumber ketidakpastian seperti galat pengukuran, variasi sampel, dan asumsi; ukur jika memungkinkan, misalnya menggunakan interval kepercayaan, lalu jelaskan atau tampilkan pada grafik. Periksa izin pemakaian data dan gambar. Contohnya, CC BY-ND mensyaratkan atribusi dan tidak mengizinkan distribusi karya turunan; baca lisensi lengkap sebelum menggunakan materi. **Sumber:** PDF Ketidakpastian, Etika dan Estetika Data, hlm. 3–4 dan 11–14.

## Strategi mengerjakan esai

1. Baca kata kerja pada soal: **jelaskan**, **bandingkan**, **hitung**, atau **interpretasikan**.
2. Untuk konsep: tulis definisi, unsur utama, contoh, lalu alasan yang menghubungkan contoh dengan konsep.
3. Untuk hitungan: tulis diketahui dan ditanya, rumus, substitusi, hasil beserta satuan, dan kesimpulan dalam konteks.
4. Untuk uji hipotesis: tulis H₀/H₁, jenis uji dan asumsi, statistik uji, batas atau p-value, keputusan, serta interpretasi.
5. Untuk visualisasi: tentukan jenis variabel dan tujuan, pilih grafik, baca pola, lalu sebutkan batas penarikan kesimpulan.

## Sumber pribadi yang digunakan

Folder: `Akademik/Akademik/Semester 8/Perkuliahan/[STDA4101] Pengantar Sains Data/`. Rujukan mencakup Diskusi 1, 2, 4, 6, 8; Tugas 3, 5, 7; dan lembar jawaban yang tersedia. Angka dan contoh spesifik ditandai dengan sesi terkait. Materi tambahan mencakup file PDF tentang data tabular dan numerik, statistik deskriptif, visualisasi, hubungan variabel, serta ketidakpastian dan etika.
