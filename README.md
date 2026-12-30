# TRACAS Live Crew Agents

Kru agen AI untuk live streaming dalam satu paket ringan tanpa dependensi.
Delapan agen bekerja bersama, Anda cukup menyetujui.

![Contoh TRACAS Live Crew Agents](contoh/poster-crew.png)

Video contoh bergerak+audio: `contoh/contoh-tracas-live-crew-agents.mp4`

## Kru

| Agen | Tugas |
|---|---|
| Pembaca Komentar | Saring spam/duplikat, antre prioritas pertanyaan |
| Host Satu Suara | Membacakan dan menanggapi komentar, serial, antre maks 1, gagal = diam tidak diganti suara lain |
| Sutradara | Memilih scene: chart, komentar, gelombang, alarm konsensus, rekap |
| Analis Swarm | 12 agen kecil memberi suara BULL/BASE/BEAR, alarm konsensus 80% |
| Penjaga Suara | Meter level, anti-over, deteksi bisu |
| SFX | Efek pelan ber-cooldown, dirundukkan saat host bicara |
| Pemotong Klip | Menandai momen terbaik untuk klip pendek |
| Manajer Jadwal | Sesi live dan jam off |

## Jalankan

```bash
npm start        # dashboard http://127.0.0.1:8790
npm run check    # uji semua agen
```

Tanpa `npm install`: hanya Node 18+ bawaan.

## Pakai sebagai pustaka

```js
const { LiveCrew } = require("./src");
const crew = new LiveCrew({
  speak: async (text) => { /* TTS Anda, satu suara */ },
  playSfx: (name, volume) => { /* putar file SFX lisensi bebas */ },
});
await crew.onComment({ author: "Penonton", text: "Bertahan atau jebol?" });
crew.onSwarmVote("Yield", "BEAR");
console.log(crew.status());
```

## Prinsip

- Satu suara bersih, tidak bercampur, tidak over.
- Komentar dibacakan dan ditanggapi, spam disaring.
- Label **EDUKASI - BELUM TERBUKTI**, tanpa janji cuan, tanpa penonton palsu.
- Tanpa rahasia di repo: kunci API milik pengguna sendiri lewat environment.
- Panduan OBS: `docs/PANDUAN-OBS.md`.

## Lisensi

MIT. Dibuat oleh TRACAS.
