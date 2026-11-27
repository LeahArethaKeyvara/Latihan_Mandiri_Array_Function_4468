const barangLab = [
  "Keyboard",
  "Mouse",
  "Monitor",
  "Kabel HDMI"
];

function tampilkanBarang(daftarBarang, labelJudul) {
  if (labelJudul) {
    console.log(labelJudul);
  }
  if (daftarBarang.length === 0) {
    console.log("Daftar barang kosong");
    console.log("Jumlah Barang: 0");
    return;
  }
  for (let i = 0; i < daftarBarang.length; i++) {
    console.log((i + 1) + ". " + daftarBarang[i]);
  }
  console.log("Jumlah Barang: " + daftarBarang.length);
}

function tambahBarang(daftarBarang, namaBarangBaru) {
  if (namaBarangBaru === "") {
    return false;
  }
  if (daftarBarang.includes(namaBarangBaru)) {
    return false;
  }
  daftarBarang.push(namaBarangBaru);
  return true;
}
function cariBarang(daftarBarang, namaBarangDicari) {
  return daftarBarang.indexOf(namaBarangDicari);
}

function hapusBarang(daftarBarang, namaBarangDihapus) {
  const indeks = daftarBarang.indexOf(namaBarangDihapus);
  if (indeks === -1) {
    return false;
  }
  daftarBarang.splice(indeks, 1);
  return true;
}

// Integrasi
console.log("=== INVENTARIS LABORATORIUM ===");
tampilkanBarang(barangLab, "Daftar Barang Awal:");

console.log("[Tambah Barang]");
if (tambahBarang(barangLab, "Webcam")) {
  console.log("Webcam berhasil ditambahkan.");
} else {
  console.log("Webcam gagal ditambahkan.");
}

console.log("[Cari Barang]");
const indeksMonitor = cariBarang(barangLab, "Monitor");
if (indeksMonitor !== -1) {
  console.log("Monitor ditemukan pada indeks " + indeksMonitor + ".");
} else {
  console.log("Monitor tidak ditemukan.");
}

console.log("[Hapus Barang]");
if (hapusBarang(barangLab, "Mouse")) {
  console.log("Mouse berhasil dihapus.");
} else {
  console.log("Mouse tidak ditemukan, penghapusan gagal.");
}

tampilkanBarang(barangLab, "Daftar Barang Terbaru:");

// Pengujian
console.log("\n=== PENGUJIAN TAMBAHAN ===");
console.log("Tambah 'Printer':", tambahBarang(barangLab, "Printer") ? "Barang berhasil ditambahkan" : "Penambahan ditolak");
console.log("Tambah 'Monitor' (duplikat):", tambahBarang(barangLab, "Monitor") ? "Barang berhasil ditambahkan" : "Penambahan ditolak");
console.log("Tambah '' (kosong):", tambahBarang(barangLab, "") ? "Barang berhasil ditambahkan" : "Penambahan ditolak");

const hasilCariScanner = cariBarang(barangLab, "Scanner");
console.log("Cari 'Scanner' -> indeks:", hasilCariScanner);

console.log("Hapus 'Scanner':", hapusBarang(barangLab, "Scanner") ? "Penghapusan berhasil" : "Penghapusan gagal tanpa mengubah data");

console.log("Tampilkan array kosong []:");
tampilkanBarang([], "Daftar Barang Kosong:");