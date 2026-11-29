# Tulis youtube.md: judul, deskripsi, chapter (dari urutan-long.json + geseran intro), hashtag, tag — long & Short
import json,os
R=os.path.dirname(os.path.abspath(__file__))+'/'
U=json.load(open(R+'urutan-long.json'));INTRO=13.0          # intro kanal Let.growww 13 dtk (pudar lewat hitam, tidak menumpuk)
NAMA=['Kering atau banjir?','Apa itu El Niño','Kenapa 2026 pecah rekor','Bumi yang sudah lebih panas','Musim hujan telat',
      'Dari sawah sampai dompet','Kenapa tetap banjir','Kering dan banjir bersamaan','Angka bencana 2026','Persiapan sebelum puncak hujan','Penutup']
def ts(s): s=int(s+.5);return f'{s//60}:{s%60:02d}'
bab=['0:00 Pembuka']+[f'{ts(INTRO+m)} {n}' for m,n in zip(U['mulai'],NAMA)]
total=INTRO+U['total']
md=f"""# Paket YouTube — Cuaca Aneh Akhir 2026

## Video long ({ts(total)}, 16:9) — `cuaca-aneh-2026-youtube.mp4`

**Judul (pilih satu)**
1. El Niño Terkuat dalam Sejarah, Tapi Kenapa Indonesia Malah Banjir?
2. El Niño 2026 Pecah Rekor — Ini Dampaknya ke Indonesia
3. Kenapa Musim Hujan Telat Tapi Banjir Datang Duluan?

> Catatan judul 1: "terkuat dalam sejarah" belum final secara ilmiah (WMO: *berpotensi* terkuat sejak 1950). Bila ingin aman, pakai judul 2.

**Deskripsi**

El Niño 2026 mencetak rekor suhu laut di Pasifik. Harusnya Indonesia kering — tapi kenapa banjir dan hujan ekstrem justru terjadi di mana-mana? Di video ini kita bahas cara kerja El Niño dan IOD, kenapa musim hujan mundur 20–30 hari, kenapa hujan tetap bisa ekstrem, dan apa yang perlu disiapkan sebelum puncak musim hujan (Desember 2026–Februari 2027).

{chr(10).join(bab)}

Sumber data:
- BMKG — prakiraan awal & puncak musim hujan 2026/2027; pemantauan curah hujan 1–4 Nov 2026; 98 ZOM basah terdampak kekeringan (22 Sep 2026)
- BNPB — data bencana 1 Jan–20 Nov 2026; banjir Langkat & kebakaran lahan Konawe (13 Nov 2026)
- WMO — State of the Climate Update for COP31 (Nov 2026)
- Copernicus Climate Change Service — suhu laut Niño 3.4 (Sep 2026)
Peta: Natural Earth (domain publik). Angka per November 2026; cek info BMKG terbaru karena prakiraan diperbarui tiap dasarian.

**Hashtag**
#ElNino #CuacaEkstrem #MusimHujan #BMKG #Banjir #PerubahanIklim #Edukasi

**Tag**
el nino 2026, el nino terkuat, cuaca ekstrem indonesia, musim hujan 2026, musim hujan telat, banjir november 2026, bmkg, iod positif, kemarau panjang, perubahan iklim, pemanasan global, edukasi sains, cuaca aneh

---

## Short (45 dtk, 9:16) — `short/cuaca-aneh-2026-short.mp4`

**Judul:** El Niño Pecah Rekor, Kok Malah Banjir? #shorts

**Deskripsi**
Suhu laut Pasifik pecah rekor, musim hujan mundur sampai 30 hari — tapi Jawa Timur malah kena 358 mm hujan dalam sehari. Kok bisa? Siaga sebelum puncak hujan (Des–Feb). Penjelasan lengkap ada di video panjang kanal ini.
Sumber: BMKG, Copernicus.

**Hashtag:** #shorts #ElNino #CuacaEkstrem #BMKG #Banjir

**Tips:** pasang video long sebagai *Video terkait* di Short supaya penonton bisa langsung pindah.

## Thumbnail
- Long: `thumbnail-long.png` (1280×720)
- Short: `short/thumbnail-short.png` (1080×1920)
"""
open(R+'youtube.md','w').write(md);print('\n'.join(bab));print('total',ts(total))
