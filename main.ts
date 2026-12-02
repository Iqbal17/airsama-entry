/**
 * Entri make.fun — "Apakah semua air sama?" (u-coral-stork-91-apakah-semua-air-sama-09b3382a)
 *
 * DECISION RECORD — kandidat satu baris (dinilai vs kriteria juri:
 * on-subject + alasan, wit, ketajaman, kejelasan, orisinalitas):
 *
 * 1. "Tidak, air laut asin, air mata pedih, air kopi pahit — sama-sama H2O, beda nasib dan rasa."
 *    DITOLAK — daftarnya lucu tapi "beda nasib" abstrak, alasan kimianya
 *    (sama-sama H2O) malah melemahkan jawaban "tidak".
 *
 * 2. "Tidak — kalau semua air sama, kenapa air mata asin, air kopi pahit, dan air galon bikin dompet nangis?"
 *    DITOLAK — punchline dompet nangis kuat, tapi strukturnya pertanyaan
 *    balasan, bukan jawaban tegas; alasan "kenapa"-nya tersirat, kurang tajam.
 *
 * 3. "Tidak, semua air sama basahnya, tapi air mineral Rp3 ribu dan air keran gratis beda di dompet dan perut."
 *    DITOLAK — observasi harga lucu dan konkret, tapi "perut" lemah sebagai
 *    alasan, dan menyebut harga spesifik bikin lelucon cepat basi.
 *
 * 4. "Tidak — air putih bikin sehat, air mata bikin baper, air kopi bikin melek; yang sama cuma basahnya, bukan rasanya."
 *    DIPILIH (pass 1) — jawaban tegas "tidak" + alasan langsung (tiga air,
 *    tiga efek berbeda), kontras basah vs rasa tajam dan gampang dipahami
 *    sekali baca, ritme tiga contohnya cepat dan segar.
 *
 * Pass 2 (revisi): punchline dipangkas jadi "samanya cuma basah, rasanya
 *    beda." — antitesis yang sama tapi lebih ringkas dan menusuk, tanpa
 *    kehilangan alasan; baris akhir lebih pendek sehingga punchline-nya
 *    mendarat lebih cepat. Kode juga diperketat: verifikasi baca-balik
 *    sekarang menuntut isi file sama persis dengan LINE.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak — air putih bikin sehat, air mata bikin baper, air kopi bikin melek; samanya cuma basah, rasanya beda.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Verifikasi gate: baca balik, pastikan 1-140 karakter, satu baris, bukan spasi saja.
const readBack = readFileSync(entryPath, "utf8");
if (readBack.length < 1 || readBack.length > 140) {
  throw new Error(`entry.txt harus 1-140 karakter, dapat ${readBack.length}`);
}
if (readBack.trim().length === 0 || readBack.includes("\n")) {
  throw new Error("entry.txt harus satu baris teks non-kosong");
}
if (readBack !== LINE) {
  throw new Error("entry.txt tidak sama persis dengan baris yang dipilih");
}

console.log(readBack);
console.log(`chars: ${readBack.length}`);
