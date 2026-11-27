const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

function tampilkanNilai(daftarNilai) {
  console.log("=== NILAI PRAKTIK SISWA ===");
  for (let i = 0; i < daftarNilai.length; i++) {
    console.log("Siswa " + (i + 1) + ": " + daftarNilai[i]);
  }
}

function hitungRataRata(daftarNilai) {
  if (daftarNilai.length === 0) {
    return 0;
  }
  let total = 0;
  for (const nilai of daftarNilai) {
    total += nilai;
  }
  return total / daftarNilai.length;
}

function hitungJumlahTuntas(daftarNilai, batas) {
  let jumlahTuntas = 0;
  for (const nilai of daftarNilai) {
    if (nilai >= batas) {
      jumlahTuntas++;
    }
  }
  return jumlahTuntas;
}

// Rekapitulasi
tampilkanNilai(nilaiPraktik);

const jumlahSiswa = nilaiPraktik.length;
const rataRata = hitungRataRata(nilaiPraktik);
const jumlahTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
const jumlahBelumTuntas = jumlahSiswa - jumlahTuntas;

console.log("\n=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + jumlahSiswa);
console.log("Nilai Rata-rata: " + rataRata);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);

// Pengujian
const nilaiUji = [60, 65, 70, 80, 90];
const jumlahSiswaUji = nilaiUji.length;
const rataRataUji = hitungRataRata(nilaiUji);
const jumlahTuntasUji = hitungJumlahTuntas(nilaiUji, batasTuntas);
const jumlahBelumTuntasUji = jumlahSiswaUji - jumlahTuntasUji;

console.log("\n=== PENGUJIAN NILAI BARU ===");
console.log("Jumlah Siswa: " + jumlahSiswaUji);
console.log("Nilai Rata-rata: " + rataRataUji);
console.log("Jumlah Tuntas: " + jumlahTuntasUji);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntasUji);