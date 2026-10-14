// TODO(Level 9): beri tipe props yang benar — { detikAwal: number;
// onSelesai: () => void }. Tampilkan "Sisa: {n}" yang mulai dari detikAwal
// dan berkurang 1 tiap detik. Saat mencapai 0: panggil onSelesai TEPAT
// SEKALI, berhenti di 0 (tidak negatif), dan tidak ada timer tersisa.
// Saat komponen dilepas di tengah jalan, timer harus dibersihkan dan
// onSelesai tidak boleh terpanggil.
// Lihat SOAL.md untuk kontrak lengkap.
import { useEffect, useRef, useState } from 'react'

export function Countdown({ detikAwal, onSelesai }: { detikAwal: number; onSelesai: () => void }) {
  const [sisa, setSisa] = useState(detikAwal)

  const onSelesaiRef = useRef(onSelesai)
  useEffect(() => {
    onSelesaiRef.current = onSelesai
  }, [onSelesai])

  const perluJalan = sisa > 0

  useEffect(() => {
    if (!perluJalan) return
    const id = setInterval(() => setSisa((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(id)
  }, [perluJalan])

  useEffect(() => {
    if (sisa === 0) onSelesaiRef.current()
  }, [sisa])

  return <p>Sisa: {sisa}</p>
}

export default Countdown