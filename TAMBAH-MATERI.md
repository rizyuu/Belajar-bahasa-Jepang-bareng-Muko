# Cara menambah materi

Semua materi ada di folder `data` dan berbentuk teks biasa. Tambahkan baris, simpan, lalu buka `cek.html`. Halaman itu menyebutkan baris mana yang salah tulis. Kata, kanji, kalimat, dan pola tersambung sendiri.

## Kosakata (`data/kosakata.js` dan `data/kosakata-n5.js` sampai `-n2.js`)
`kata | cara baca kana | jenis | arti | tema | id (hanya kalau cek.html bilang id-nya dobel)`

    図書館 | としょかん | kb | perpustakaan | tempat

Jenis: `kb` benda, `kk1` `kk2` `kk3` kata kerja golongan 1 sampai 3, `ks-i` `ks-na` kata sifat, `ket` keterangan, `tanya`, `tunjuk`, `ganti`, `bil`, `ung` ungkapan, `sambung`, `akhiran`. Kata kerja ditulis dalam bentuk kamus; bentuk lainnya dibuat otomatis.

## Kalimat dan soal (`data/kalimat-n5.js` sampai `-n2.js`)
`kalimat | arti | catatan (boleh kosong)`

    私{わたし} <wa は* ~を/に/で> 学生{がくせい} です 。 | Saya pelajar.

- Pisahkan tiap kata dengan spasi.
- Kanji diikuti cara bacanya di dalam `{ }`.
- `は*` dan `へ*` untuk partikel yang dibaca wa dan e.
- `食{た}べます=食べる` menyambungkan kata yang berubah bentuk ke bentuk kamusnya.
- Baris yang diawali `? ` hanya muncul di Contoh soal dan latihan, tidak di daftar contoh kalimat.
- `<wa ... >` menandai pola tata bahasa. Setelah `~` tulis tiga jawaban pengecoh. Setelah `+` tulis jawaban lain yang juga benar. Tanpa `~`, bagian itu hanya jadi tautan.

## Kanji (`data/kanji.js` untuk N5, `data/kanji-n4.js` sampai `-n2.js`)
`kanji | arti | on (katakana) | kun (hiragana, titik sebelum okurigana) | komponen | tahap | cerita arti | cerita bacaan | contoh kata`

Contoh kata ditulis `kata:bacaan:arti`, dipisah titik koma. Kolom ini boleh kosong. Level ditentukan oleh `"N4"` di baris terakhir berkas. Nomor tahap berlanjut terus dari N5 ke N2, dan di situs dihitung ulang dari 1 untuk tiap level.

Kalau punya Python, berkas N4 sampai N2 bisa disusun ulang dari `sumber/kanji-n4.txt` dan seterusnya dengan `python3 susun_kanji.py`. Tahapnya dibagi otomatis.

    休 | istirahat | キュウ | やす.む | 亻 木 | 7 | Orang bersandar di pohon. | Baca YASU-mu.

Komponen yang belum ada ditambahkan di `data/komponen.js`. Kanji baru tetap jalan tanpa animasi goresan.

## Pola tata bahasa (`data/pola-n5.js` sampai `-n2.js`)
Salin satu blok `{id: ...}` yang sudah ada, ganti isinya, dan beri `id` baru. Bagian-bagiannya tampil di halaman materi dengan urutan ini:

| Kolom | Muncul sebagai |
|---|---|
| `fungsi` | Fungsi, satu kalimat |
| `bentuk` | tabel Pola kalimat: `["jenis kata", "rumus", "contoh"]` |
| `jelas` | Penggunaan. `\n` untuk paragraf baru |
| `keliru` | yang sering keliru |
| `ringkas` | Kesimpulan |
| `mirip` | id pola lain yang mirip |

Lalu tambahkan paling sedikit tiga kalimat yang memakai `<id-baru ... ~...>` di berkas kalimat level itu. Bab baru ditambahkan di daftar `BAB` paling atas, lengkap dengan `level`.

## Paket soal JLPT (`data/jlpt-n5.js` sampai `-n2.js`)
Tambahkan paket baru di bawah paket yang sudah ada, sebelum tanda penutup. Tiap baris diawali satu tanda:

    #PAKET n5-2|N5|Paket latihan N5 nomor 2
    #BAGIAN kosakata|Huruf dan kosakata|10
    @baca
    ? わたしの　うちは　駅の　__東__に　あります。
    * ひがし
    - にし
    - みなみ
    - きた
    = Rumah saya ada di sebelah timur stasiun.
    ! 東 dibaca ひがし (timur).

| Tanda | Artinya |
|---|---|
| `#PAKET id|level|nama` | paket baru. Id harus unik |
| `#BAGIAN id|nama|menit` | bagian ujian dengan waktunya |
| `@jenis` | jenis soal, lihat di bawah |
| `?` | pertanyaan. `__kata__` = garis bawah, `（　　　）` = kurung kosong |
| `*` dan `-` | jawaban benar dan pilihan salah. Urutannya diacak otomatis |
| `=` dan `!` | arti dan pembahasan |
| `>` | satu paragraf teks bacaan. Semua `?` di bawahnya memakai teks itu |
| `~` | arti teks bacaan |
| `&` | naskah suara, misalnya `& 女：いっしょに帰りませんか。` |
| `:` | situasi, untuk jenis `ujar` |

Jenis soal: `baca` `tulis` `susunkata` `konteks` `padan` `pakai` (kosakata), `bentuk` `bintang` `rumpang` (tata bahasa), `pendek` `sedang` `panjang` `padu` `gagasan` `info` (membaca), `tugas` `poin` `garis` `ujar` `jawab` `gabung` (mendengarkan).

- Semua jenis punya 4 pilihan, kecuali `ujar` dan `jawab` yang punya 3.
- `bintang`: tulis potongan dengan urutan yang benar, dan beri ★ pada yang ditanyakan. Pilihannya dibuat otomatis: `? この　[みせで|いちばん|★おいしい|ケーキは]　どれですか。`
- `rumpang`: beri nomor 【1】 【2】 di teks, lalu `? 【1】` untuk tiap nomor.
- Furigana `{ }` boleh ditulis. Saat mengerjakan furigananya disembunyikan, dan baru tampil di pembahasan.
- Suaranya dibacakan HP pembaca, jadi tidak perlu berkas audio.

Untuk level yang belum ada (misalnya N1), buat berkas baru, lalu tambahkan baris `<script>`-nya di `index.html` dan `cek.html`, meniru baris yang sudah ada.

## Percakapan (`data/percakapan.js`)
Salin satu blok. Tiap baris berisi siapa yang bicara (`"kiri"` atau `"kanan"`), kalimat dengan notasi yang sama, dan artinya.

## Kalau dibantu AI lain
Tempel berkas ini beserta 10 baris contoh dari berkas data, lalu minta misalnya: "Buatkan 10 kalimat tingkat N5 untuk pola てから dengan format ini, arti bahasa Indonesia, dan tiga pengecoh yang benar-benar salah." Hasilnya periksa dulu di kamus seperti jisho.org sebelum dipasang, karena AI bisa salah di cara baca dan nuansa. Setelah itu buka `cek.html`.

## Folder `sumber/` (hanya untuk yang bisa Python)
Naskah singkat yang dipakai menyusun data N5 sampai N2. `python3 susun.py folder-data` menulis ulang semua berkas `pola-`, `kalimat-`, `kosakata-n*`, dan `jlpt-` sekaligus menambahkan furigana (perlu `pip install sudachipy sudachidict_core`). Kalau kamu mengedit langsung di folder `data`, jangan jalankan `susun.py`, karena editanmu akan tertimpa.
