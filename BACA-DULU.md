# Website belajar bahasa Jepang Muko

Situs ini murni HTML, CSS, dan JavaScript. Tidak perlu server, database, atau proses build, dan **tidak ada bagian yang bergantung pada Claude**. Semua berkasnya milikmu.

## Mencoba di komputer
Ekstrak foldernya, lalu klik dua kali `index.html`.

## Memasang online (gratis, dari laptop)

### Cara paling cepat: Netlify Drop
1. Masuk atau daftar di app.netlify.com. Akunnya kamu sendiri yang buat.
2. Buka app.netlify.com/drop.
3. Seret folder `website-jepang` (atau berkas zip-nya) ke kotak di halaman itu.
4. Tunggu sampai muncul alamat yang berakhiran `netlify.app`. Itu alamat situsmu.
5. Kalau situsnya masih tertutup untuk orang lain, ubah visibilitasnya jadi publik di pengaturan proyek.

Memperbarui: buka proyeknya, lalu seret folder yang baru ke bagian **Production deploys**.

### Cara yang enak untuk jangka panjang: GitHub Pages
Dengan ini kamu bisa mengedit materi langsung dari browser HP.
1. Buat akun di github.com, lalu buat repository baru yang **Public**.
2. Pilih **Add file > Upload files**, seret **isi** folder `website-jepang` (bukan foldernya), lalu **Commit changes**.
3. Buka **Settings > Pages**. Di **Build and deployment** pilih **Deploy from a branch**, pilih branch `main` dan folder `/(root)`, lalu **Save**.
4. Beberapa menit kemudian alamat situsmu muncul di halaman yang sama.

Memperbarui: buka berkas di folder `data`, ketuk ikon pensil, ubah, lalu **Commit changes**.

Setelah online lewat https, di Chrome Android kamu bisa memilih **Tambahkan ke layar utama**. Situsnya terbuka seperti aplikasi, dan halaman yang sudah pernah dimuat tetap jalan tanpa internet.

### Sebelum diunggah
- Folder `sumber/`, `cek.html`, `js/cek.js`, dan berkas `.md` selain `LISENSI.md` tidak dipakai pengunjung. Boleh dihapus dari salinan yang kamu unggah.
- Ikutkan `_headers`. Netlify membacanya untuk menambah pengaman. Di GitHub Pages berkas itu diabaikan, tidak apa-apa.
- Setiap mengganti isi situs, naikkan angka `muko-13` di `sw.js`, supaya simpanan di HP pengunjung lama ikut dibersihkan.
- Nyalakan verifikasi dua langkah di akun Netlify, GitHub, dan emailmu. Yang bisa mengubah situs ini adalah siapa pun yang masuk ke akun itu.

## Keamanan
- Situs ini tidak punya login, database, atau formulir yang mengirim data. Kemajuan dan catatan hanya ada di browser pengunjung.
- Satu-satunya permintaan ke luar adalah huruf dari Google Fonts, jadi Google bisa melihat alamat IP pengunjung. Baris pengaman (Content-Security-Policy) di `index.html` menolak skrip dan kiriman data ke alamat lain. Kalau nanti menambah layanan luar, misalnya statistik pengunjung, baris itu harus ikut diubah.
- Kode cadangan disaring sebelum dipakai. Walau begitu, pakai kode milikmu sendiri saja.
- Di GitHub Pages, semua situs di `namamu.github.io` berbagi penyimpanan browser yang sama. Jangan pasang kode dari orang yang tidak kamu kenal di repository lain pada akun itu.
- Di komputer bersama, orang berikutnya bisa melihat kemajuan dan catatan di browser itu. Hapus lewat Pengaturan.

## Peta berkas
| Berkas | Isinya |
|---|---|
| `merek.js` | nama, slogan, warna bulu Muko, warna utama |
| `css/gaya.css` | seluruh tampilan. Warna pastel ada di baris `--p1` sampai `--p6` paling atas: yang kiri untuk mode terang, yang kanan untuk mode gelap |
| `js/pemandangan.js` | gambar pemandangan tiap bab |
| `js/muko.js` | gambar Muko dan posenya |
| `data/pola-n5.js` sampai `data/pola-n2.js` | bab dan pola tata bahasa tiap level (urutan di sini = urutan jalur) |
| `data/kalimat-n5.js` sampai `data/kalimat-n2.js` | contoh kalimat dan contoh soal tiap level |
| `data/jlpt-n5.js` sampai `data/jlpt-n2.js` | paket latihan soal JLPT |
| `data/kosakata.js`, `data/kosakata-n5.js` sampai `-n2.js` | kata dasar dan kata tambahan tiap level |
| `data/kanji.js` (N5), `data/kanji-n4.js` sampai `-n2.js` | kanji per level, dengan cerita dan contoh kata |
| `data/komponen.js`, `data/komponen-2.js` | potongan penyusun kanji |
| `data/goresan.js`, `data/goresan-n4.js` sampai `-n2.js` | urutan goresan, dimuat hanya saat dibutuhkan |
| `data/percakapan.js`, `data/huruf.js` | kaiwa dan tabel kana |
| `data/goresan.js` | urutan goresan (KanjiVG) |
| `js/jlpt.js` | halaman JLPT, waktu, dan perkiraan nilai |
| `sumber/` | naskah asli materi N5 sampai N2 dan penyusunnya (`susun.py`). Tidak dipakai situs, boleh tidak diunggah |
| `js/simpan.js` | jarak ulangan, bisa diubah di `JARAK` |
| `_headers` | pengaman tambahan untuk Netlify |
| `sw.js` | simpanan untuk dibuka tanpa internet |
| `LISENSI.md` | sumber dan lisensi data, jangan dihapus |
| `cek.html` | pemeriksa data, buka setiap selesai menambah materi |

Isi materi: N5 73 pola, N4 73 pola, N3 91 pola, N2 90 pola. Kanji: N5 107, N4 153, N3 365, N2 400. Cara menambah materi ada di `TAMBAH-MATERI.md`.

## Yang perlu diketahui
- Semua penjelasan, kalimat, dan soal ditulis sendiri. Jangan menempel halaman, soal, atau audio dari buku atau ujian JLPT asli ke situs yang dibuka untuk umum, karena itu ada hak ciptanya.
- Penjelasan belum diperiksa penutur asli. Kalau ada pembaca yang memberi koreksi, ubah langsung di berkas datanya.
- Nilai di latihan JLPT hanya perkiraan dari jumlah jawaban benar.
- Kemajuan belajar tersimpan di browser tiap pengunjung. Belum ada akun, jadi tidak pindah otomatis antar HP. Di Pengaturan ada kode cadangan.
- Beranda untuk pengunjung baru berisi perkenalan. Setelah belajar satu materi, isinya berganti jadi pekerjaan hari ini.
- Suara memakai suara bahasa Jepang bawaan HP. Kalau HP belum punya, tombol suara menampilkan pesan.
- Huruf (font) dimuat dari Google Fonts. Tanpa internet, situs memakai huruf bawaan HP.

## Lisensi yang harus tetap dicantumkan
- `data/goresan.js` dan `data/goresan-n4.js` sampai `-n2.js` berasal dari KanjiVG, (C) Ulrich Apel, CC BY-SA 3.0. Tulisan sumbernya sudah ada di halaman Tentang; jangan dihapus.
- Font Figtree, Zen Maru Gothic, dan Klee One: SIL Open Font License.
- Bacaan kata dan kanji dicocokkan dengan JMdict dan KANJIDIC2 (EDRDG). Datanya tidak disalin ke situs ini.
