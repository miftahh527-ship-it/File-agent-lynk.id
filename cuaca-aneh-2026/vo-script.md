# Cuaca Aneh Akhir 2026 — naskah VO (versi data tervalidasi)

Suara: **Mawar – Warm Educator & Storyteller** (`4Yq4ejKhkWeLHtZevhaz`), model **`eleven_v4`** (pakai tag intonasi), bahasa Indonesia.
Versi 1 (`eleven_multilingual_v2`) dinilai datar → diganti v4 + tag. Ukuran: rentang nada 5,4 → 8,9 semiton, dinamika 8,0 → 10,6 dB.
Flow ElevenLabs: `MW8457RJl1GvETv1Gjfq` ("Cuaca Aneh 2026 — Adegan 1").
Musik: `assets/audio/music.mp3` (eleven_music_v2, dipotong 41 dtk + fade), vol .14.
SFX: sfx-swell, sfx-whoosh, sfx-ping, sfx-hujan (eleven_text_to_sound_v2).

| Klip | Mulai | Durasi | Naskah + arahan intonasi |
|---|---|---|---|
| vo1.mp3 | 0,5 | 7,3 dtk | [curious] Tahun ini... ilmuwan iklim dunia KAGET. [dramatically] Lautan Pasifik memanas — sampai memecahkan REKOR! |
| vo2.mp3 | 8,4 | 5,8 dtk | [warmly] Fenomena yang namanya El Nino ini... [curious] biasanya justru bikin Indonesia KERING kerontang. |
| vo3.mp3 | 14,5 | 11,7 dtk | [mischievously] Tapi... coba lihat berita minggu-minggu terakhir. [serious] Banjir di Aceh. Banjir di Langkat. [surprised] Hujan tiga ratus lima puluh delapan milimeter... dalam SEHARI, di Jawa Timur! |
| vo4.mp3 | 26,6 | 13,6 dtk | [curious] Kok bisa... kemarau panjang dan banjir, terjadi di tahun yang SAMA? [excited] Di video ini, kita bongkar pelan-pelan. [softly] Dan di akhir... ada hal PENTING yang perlu kamu siapkan — sebelum puncak musim hujan. |

Durasi adegan 1: 42 dtk (animasi dipetakan ke jeda kalimat VO lewat `JANGKAR` di src.html).

## Adegan 1 — Hook (0:00–0:42) · video long 16:9

Tahun ini, ilmuwan iklim dunia kaget. Lautan Pasifik memanas sampai memecahkan rekor.
Fenomena yang namanya El Niño ini biasanya justru bikin Indonesia kering kerontang.
Tapi coba lihat berita minggu-minggu terakhir. Banjir di Aceh. Banjir di Langkat.
Hujan 358 milimeter dalam sehari di Jawa Timur.
Kok bisa, kemarau panjang dan banjir terjadi di tahun yang sama?
Di video ini, kita bongkar pelan-pelan. Dan di akhir, ada hal penting yang perlu kamu siapkan sebelum puncak musim hujan.

## Koreksi data terhadap brief (berlaku untuk adegan berikutnya)

| Brief | Diganti / dipastikan | Sumber |
|---|---|---|
| "Banjir di Medan" | **Banjir di Langkat** (Desa Sekoci, Besitang, 12 Nov 2026; ±835 rumah terdampak) | BNPB, 13 Nov 2026 |
| Banjir Aceh | valid: 21.109 jiwa terdampak (per 16 Nov), banjir lagi 22 Nov | Tirto, Radar Batu |
| 358 mm Jatim, 300 mm Bali | valid: pemantauan BMKG 1–4 Nov 2026 (ambang ekstrem 150 mm/hari) | BMKG prakiraan sepekan 6–12 Nov |
| Niño 3.4 "rekor Nov 2015 +2,72 °C" | **tidak ditemukan sumbernya** → pakai: Copernicus, suhu laut Niño 3.4 mencapai rekor 29,70 °C pada Sept 2026; BMKG: anomali Agustus +2,83 °C (sangat kuat) | CNN Indonesia, Kompas, Medcom |
| "El Niño terkuat dalam ribuan tahun" | **dilunakkan**: "berpotensi terkuat sejak pencatatan modern (1950)" — Copernicus & Met Office belum memastikan | WMO, Kompas |
| WMO 1,47 °C (Jan–Sep 2026) | valid (±0,13 °C) | WMO State of the Climate Update COP31 |
| 529 ZOM (61,08%), mundur 20–30 hari | valid; puncak Des 2026–Feb 2027 | BMKG via IDN Times, Detik |
| 98 ZOM basah ikut kemarau | valid: 98 dari 110 ZOM bertipe basah (rilis 22 Sep 2026) | ANTARA |
| IOD positif | **diperhalus**: per Sept IOD +0,376 (masih netral), BMKG melihat peluang menuju positif Sep–Des | ANTARA, Media Indonesia |
| Konawe ±6 ha terbakar | valid: Desa Pondidaha, 11 Nov 2026, padam 12 Nov | BNPB, 13 Nov 2026 |
| BNPB 2.390 bencana (1 Jan–18 Nov), 99,24% hidrometeorologi, 644 banjir | valid; data terbaru 2.418 kejadian (s.d. 20 Nov) | BNPB, ANTARA |

Peta: garis pantai Natural Earth 1:10m (domain publik), proyeksi Mercator.
