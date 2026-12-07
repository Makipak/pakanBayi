// Acuan standar untuk balita. Sumber:
// - BB & Seng (asupan): Permenkes RI No. 28 Tahun 2019 tentang AKG (kelompok 1-3 th & 4-6 th).
// - Hb: WHO, anemia bila Hb < 11,0 g/dL pada anak 6-59 bulan (aplikasi ini hanya 0-59 bulan).
// - Seng serum: IZiNCG, rendah bila < 65 µg/dL (anak < 10 th, sampel pagi tidak puasa).

export type KelompokUsia = "1-3" | "4-6";

export const STANDAR_GIZI: Record<
  KelompokUsia,
  { label: string; beratKg: number; sengAsupanMg: number }
> = {
  "1-3": { label: "1–3 tahun", beratKg: 13, sengAsupanMg: 3 },
  "4-6": { label: "4–6 tahun", beratKg: 19, sengAsupanMg: 5 },
};

export const HB_MIN_NORMAL = 11.0; // g/dL
export const ZINC_SERUM_MIN = 65; // µg/dL

/** Kelompok AKG untuk usia (bulan). Di bawah 12 bulan tidak masuk kelompok mana pun. */
export function kelompokUsia(usiaBulan: number): KelompokUsia | null {
  if (usiaBulan >= 48) return "4-6";
  if (usiaBulan >= 12) return "1-3";
  return null;
}
