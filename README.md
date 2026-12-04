# frontend-nrp

Repo tugas mata kuliah **Frontend**, dibuat dari template [`webdev-if-its/frontend-template`](https://github.com/webdev-if-its/frontend-template). Ganti judul di atas jadi nama repo kalian sendiri (`frontend-nrp`, contoh: `frontend-5025201012`).

## Aturan Umum

- Tugas tiap pertemuan disimpan di folder `pertemuan-XX/` pada repo ini — masing-masing adalah project Vite + React + TypeScript sendiri (`npm install` terpisah per folder).
- Commit message wajib menyebut level yang dicapai: `pertemuan-XX: level N selesai`.
- Deadline push: sebelum pertemuan berikutnya dimulai.
- Semua level dicek otomatis lewat `npm run levels` (Vitest) — baca `pertemuan-XX/SOAL.md` tiap minggu untuk detail levelnya.

## Mengambil Pertemuan Baru Tiap Minggu

Repo ini **tidak otomatis sinkron** dengan template dosen. Begitu ada pertemuan baru, jalankan (ganti `pertemuan-02` sesuai minggu berjalan):

```bash
git fetch https://github.com/webdev-if-its/frontend-template.git main
git checkout FETCH_HEAD -- pertemuan-02
```

Perintah ini **aman dijalankan kapan pun** — tidak akan menimpa folder pertemuan lain yang sudah kalian kerjakan, karena hanya mengambil folder yang disebutkan. Setelah itu, `cd pertemuan-02 && npm install`, lalu commit folder barunya seperti biasa.

Kalau dosen memperbaiki sesuatu di pertemuan yang sudah dirilis (mis. ada bug di test), biasanya cukup ambil ulang file yang diperbaiki saja, bukan seluruh folder — akan diumumkan file mana yang berubah.

---

Bagian di bawah ini **isi bertahap** sesuai level yang sedang kalian kerjakan (lihat `pertemuan-XX/SOAL.md`) — heading-nya dicek otomatis, jangan diganti namanya.

## Struktur Project
`main.tsx` adalah file utama yang digunakan untuk menjalankan aplikasi React dan menghubungkan aplikasi dengan elemen HTML yang ada di `index.html`, sedangkan `App.tsx` berperan sebagai tempat untuk membuat dan mengatur tampilan utama dari aplikasi React yang akan ditampilkan kepada pengguna.

## Identitas
- Nama: Muh Yuga Billawal Rizqi
- NRP: 5053231022
- Kelas: Pengembangan Frontend Dasar

## Commit vs Push
`Commit` adalah seperti checkpoint di antara perubahan-perubahan kecil yang kita buat dalam project dan masih tersimpan secara lokal jika belum dilakukan push, sedangkan `push` adalah proses mengirim commit tersebut ke repository GitHub agar perubahan yang kita buat dapat tersimpan dan dilihat secara online.

## JSX vs TSX
.jsx adalah file JavaScript yang digunakan untuk menulis kode React dengan JSX, sedangkan .tsx adalah file TypeScript yang juga mendukung JSX. Perbedaannya adalah .tsx dapat menggunakan fitur TypeScript seperti tipe data pada props sehingga kode menjadi lebih terstruktur dan mengurangi kesalahan. Project ini menggunakan .tsx karena menggunakan TypeScript untuk memberikan pengecekan tipe pada kode React.

## Kenapa Union Type untuk Status
Union type lebih baik daripada menggunakan `string` karena status yang digunakan hanya memiliki tiga pilihan, yaitu `pending`, `selesai`, dan `batal`. Dengan union type, TypeScript dapat membatasi nilai yang boleh digunakan sehingga kesalahan penulisan status dapat diketahui lebih awal.


## Refleksi
Konsep yang paling mengubah cara berpikir saya adalah penggunaan komponen dan props. Dibandingkan HTML biasa yang langsung menulis struktur halaman, JSX/TSX memungkinkan tampilan dibuat dalam komponen yang bisa digunakan kembali dan datanya dapat dikirim melalui props.

## Refleksi Pertemuan 3
Hal yang paling mengubah cara berpikir saya adalah conditional rendering dan penggunaan Tailwind CSS. Dengan conditional rendering, tampilan dapat menyesuaikan kondisi data tanpa harus menulis banyak struktur HTML. Tailwind juga membuat styling lebih praktis karena class untuk tampilan dapat langsung ditulis pada elemen.

## Refleksi Pertemuan 4
Variabel biasa akan di-reset setiap komponen dirender ulang dan perubahannya
tidak membuat React me-render ulang tampilan, sedangkan state (useState)
nilainya dipertahankan antar render dan setiap perubahannya lewat setter
memicu render ulang sehingga UI ikut berubah. e.target.value perlu diubah
dulu ke number karena nilainya selalu bertipe string, sehingga kalau langsung
dijumlahkan hasilnya menjadi penggabungan string ("10" + "3" = "103"),
bukan penjumlahan angka (13).

## Refleksi Pertemuan 6
Efek yang memasang timer atau listener wajib punya cleanup karena pemasangannya terjadi di luar React. Kalau cleanup dilupakan, timer dan listener lama tetap hidup setelah komponen dilepas atau efek jalan ulang. Akibatnya timer menumpuk, `setState` dipanggil pada komponen yang sudah hilang, dan terjadi memory leak. Di development, StrictMode sengaja menjalankan efek dua kali (pasang, cleanup, pasang lagi), sehingga `console.log` di efek muncul dua kali. Dengan begitu efek yang lupa cleanup langsung ketahuan.

## Refleksi Pertemuan 9
Memisahkan fungsi API dari komponen membuat komponen hanya fokus pada state dan tampilan, sedangkan detail HTTP (alamat, header, JSON.stringify) ada di satu tempat sehingga mudah diubah, dipakai ulang oleh banyak komponen, dan di-test/di-mock tanpa menyentuh UI. fetch tidak otomatis melempar error untuk respons 404/500 karena dari sisi jaringan permintaan tetap berhasil: server menjawab, sehingga promise hanya ditolak kalau jaringan gagal. Status HTTP error harus kita periksa sendiri lewat res.ok lalu melempar Error secara manual.

## Refleksi Pertemuan 10
Context sebaiknya dipakai untuk data yang dibutuhkan banyak komponen di level berbeda (tema, user login, bahasa) supaya tidak terjadi props drilling; kalau data hanya dioper satu atau dua tingkat, props biasa lebih sederhana dan eksplisit. Dua komponen yang sama-sama memanggil useFetch tidak berbagi data karena custom hook hanya berbagi logika, bukan state: setiap pemanggilan membuat useState dan useEffect sendiri, sehingga masing-masing melakukan fetch dan menyimpan datanya sendiri.

## Refleksi Pertemuan 11
<Navigate /> adalah komponen deklaratif: ia dirender sebagai bagian dari JSX dan langsung mengalihkan halaman saat dirender (cocok untuk redirect berbasis kondisi, seperti di ProtectedRoute). useNavigate() adalah hook yang mengembalikan fungsi imperatif, dipanggil manual di event handler atau efek, misalnya setelah submit form atau tombol "Kembali". Protected route di frontend saja tidak cukup karena seluruh kode JavaScript dikirim ke browser dan bisa dilihat, dimodifikasi, atau dilewati pengguna (misalnya mengubah state, atau memanggil API langsung tanpa membuka halaman). Pembatasan di UI hanya menyembunyikan tampilan; data yang sebenarnya harus diamankan di server lewat autentikasi dan otorisasi pada setiap request API.