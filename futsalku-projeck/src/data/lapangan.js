export const daftarLapangan = [
  {
    id: 1,
    nama: 'Lapangan A',
    jenis: 'Outdoor',
    deskripsi: 'Rumput sintetis, outdoor.',
    harga: 120000,
    fasilitas: ['Rumput sintetis', 'Lampu sorot', 'Tempat duduk penonton'],
  },
  {
    id: 2,
    nama: 'Lapangan B',
    jenis: 'Indoor',
    deskripsi: 'Lantai vinyl, indoor.',
    harga: 150000,
    fasilitas: ['Lantai vinyl', 'Ruangan ber-AC', 'Ruang ganti'],
  },
  {
    id: 3,
    nama: 'Lapangan C',
    jenis: 'Outdoor',
    deskripsi: 'Rumput sintetis, cocok untuk latihan.',
    harga: 100000,
    fasilitas: ['Rumput sintetis', 'Lampu sorot', 'Area parkir'],
  },
]

export function formatRupiah(angka) {
  return `Rp${angka.toLocaleString('id-ID')}`
}

export function formatJam(jam) {
  return `${String(jam).padStart(2, '0')}.00`
}