// TODO(Level 8): komponen TANPA props. Ambil :id lewat useParams, cari
// pengguna di `daftarPengguna` (dari '../data'), lalu render:
// - kalau ketemu: teks "Pengguna #{id}" dan <h2>{nama pengguna}</h2>,
// - kalau tidak: "Pengguna tidak ditemukan".
// Lihat SOAL.md untuk kontrak lengkap.
import { useParams } from 'react-router-dom'
import { daftarPengguna } from '../data'

export function DetailPengguna() {
  const { id } = useParams()
  const idNum = Number(id)
  const user = Number.isInteger(idNum) ? daftarPengguna.find((u) => u.id === idNum) : undefined

  if (!user) return <p>Pengguna tidak ditemukan</p>

  return (
    <div>
      <p>{`Pengguna #${user.id}`}</p>
      <h2>{user.nama}</h2>
    </div>
  )
}

export default DetailPengguna
