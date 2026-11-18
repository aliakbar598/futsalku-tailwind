// Data lapangan dipakai di beberapa komponen, jadi ditaruh di satu tempat
export const daftarLapangan = [
  { id: 1, nama: 'Lapangan A', deskripsi: 'Rumput sintetis, outdoor.', harga: 120000 },
  { id: 2, nama: 'Lapangan B', deskripsi: 'Lantai vinyl, indoor.', harga: 150000 },
  { id: 3, nama: 'Lapangan C', deskripsi: 'Rumput sintetis, cocok untuk latihan.', harga: 100000 },
]

// Contoh: 120000 -> "Rp120.000"
export function formatRupiah(angka) {
  return `Rp${angka.toLocaleString('id-ID')}`
}

// Contoh: 9 -> "09.00"
export function formatJam(jam) {
  return `${String(jam).padStart(2, '0')}.00`
}