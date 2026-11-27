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