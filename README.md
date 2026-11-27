# Tugas Mandiri Pemrograman Web: Integrasi Array dan Function dalam JavaScript

## Identitas Siswa
- **Nama:** SARINI
- **Kelas:** XI RPL 2
- **NIS:** 4468

## Deskripsi Program
1. **`01-inventaris-lab.js` (Sistem Pengelolaan Inventaris Laboratorium Komputer):** Mengelola daftar perangkat lab menggunakan operasi Array (`push`, `includes`, `indexOf`, `splice`, `length`) yang dibungkus dalam fungsi terpisah.
2. **`02-pengolahan-nilai.js` (Pengolahan Nilai Praktik Siswa):** Menampilkan nilai siswa, menghitung rata-rata nilai, serta menghitung jumlah siswa yang tuntas dan belum tuntas berdasarkan batas ketuntasan.

## Daftar Function dan Kegunaannya
- tampilkanBarang(daftarBarang, labelJudul): Menampilkan daftar barang bernomor urut, jumlah barang, atau pesan jika array kosong.
- tambahBarang(daftarBarang, namaBarangBaru): Memvalidasi string kosong dan duplikasi data, menambah barang baru dengan push(), lalu mengembalikan true atau false.
- cariBarang(daftarBarang, namaBarangDicari): Mencari posisi barang dengan indexOf() dan mengembalikan indeksnya (atau -1 jika tidak ada).
- hapusBarang(daftarBarang, namaBarangDihapus): Mencari indeks barang dan menghapusnya dengan splice(), mengembalikan true jika berhasil atau false jika tidak ditemukan.
- tampilkanNilai(daftarNilai): Menampilkan daftar nilai beserta nomor urut siswa.
- hitungRataRata(daftarNilai): Menghitung rata-rata nilai menggunakan perulangan dan mengembalikan hasilnya (atau 0 jika array kosong).
- hitungJumlahTuntas(daftarNilai, batas): Menghitung banyaknya nilai yang lebih besar atau sama dengan batas ketuntasan.

## Cara Menjalankan Program
Jalankan di terminal menggunakan Node.js di dalam folder Tugas-Mandiri-Array-Function-4468:

node 01-inventaris-lab.js
node 02-pengolahan-nilai.js

## Hasil Pengujian
- Soal 1 (01-inventaris-lab.js): Data awal terdiri dari 4 barang, lalu ditambah Webcam, dicari Monitor (ditemukan di indeks 2), dan dihapus Mouse sehingga sisa barang tetap 4. Pada pengujian tambahan, menambah Printer berhasil, menambah Monitor dan string kosong ditolak, mencari Scanner mengembalikan -1, menghapus Scanner gagal tanpa mengubah data, dan array kosong [] menampilkan pesan daftar barang kosong.
- Soal 2 (02-pengolahan-nilai.js): Data awal [80, 70, 90, 65, 75, 85] dengan batas tuntas 75 menghasilkan jumlah siswa 6, nilai rata-rata 77.5, jumlah tuntas 4, dan jumlah belum tuntas 2. Pada pengujian data [60, 65, 70, 80, 90] dengan batas 75 menghasilkan jumlah siswa 5, nilai rata-rata 73, jumlah tuntas 2, dan jumlah belum tuntas 3.