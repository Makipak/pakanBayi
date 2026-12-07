import { Card } from "@/components/ui";
import {
  HB_MIN_NORMAL,
  STANDAR_GIZI,
  ZINC_SERUM_MIN,
  kelompokUsia,
  type KelompokUsia,
} from "@/lib/standar-gizi";

type Lab = { hbValue: number; zincValue: number } | null | undefined;

const KELOMPOK: KelompokUsia[] = ["1-3", "4-6"];

/**
 * Acuan standar (BB, Hb, Zinc) untuk rentang usia 1-3 dan 4-6 tahun,
 * dengan data BB/Hb/Zinc balita ini di bawahnya.
 */
export function StandarGiziCard({
  usiaBulan,
  beratAwal,
  beratTerakhir,
  baseline,
  endline,
}: {
  usiaBulan: number;
  beratAwal: number;
  beratTerakhir: number | null;
  baseline: Lab;
  endline: Lab;
}) {
  const aktif = kelompokUsia(usiaBulan);

  const th = (k: KelompokUsia) =>
    `px-3 py-2 text-center font-medium ${aktif === k ? "bg-teal-50 text-teal-700" : "text-slate-500"}`;
  const td = (k: KelompokUsia) =>
    `px-3 py-2 text-center ${aktif === k ? "bg-teal-50 font-semibold text-slate-900" : "text-slate-700"}`;

  return (
    <Card>
      <h2 className="mb-1 font-medium text-slate-900">Standar Acuan &amp; Data Balita</h2>
      <p className="mb-3 text-xs text-slate-500">
        Usia balita: {usiaBulan} bln{" "}
        {aktif ? `→ kelompok ${STANDAR_GIZI[aktif].label} (disorot)` : "(di bawah 1 tahun, di luar kelompok AKG di bawah)"}
      </p>

      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-3 py-2 text-left font-medium text-slate-500">Parameter</th>
              {KELOMPOK.map((k) => (
                <th key={k} className={th(k)}>
                  {STANDAR_GIZI[k].label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-3 py-2 text-slate-700">Berat badan (AKG)</td>
              {KELOMPOK.map((k) => (
                <td key={k} className={td(k)}>
                  {STANDAR_GIZI[k].beratKg} kg
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-3 py-2 text-slate-700">Hemoglobin (WHO)</td>
              {KELOMPOK.map((k) => (
                <td key={k} className={td(k)}>
                  ≥ {HB_MIN_NORMAL.toFixed(1)} g/dL
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-3 py-2 text-slate-700">Zinc (darah, IZiNCG)</td>
              {KELOMPOK.map((k) => (
                <td key={k} className={td(k)}>
                  ≥ {ZINC_SERUM_MIN} µg/dL
                </td>
              ))}
            </tr>
            <tr>
              <td className="px-3 py-2 text-slate-700">Zinc asupan (AKG)</td>
              {KELOMPOK.map((k) => (
                <td key={k} className={td(k)}>
                  {STANDAR_GIZI[k].sengAsupanMg} mg/hari
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <h3 className="mb-2 mt-5 text-sm font-medium text-slate-900">Data balita ini</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-500">Berat badan</p>
          <p className="mt-1 text-sm text-slate-900">Awal: {beratAwal} kg</p>
          <p className="text-sm text-slate-900">Terakhir: {beratTerakhir !== null ? `${beratTerakhir} kg` : "-"}</p>
        </div>

        <LabBox
          judul="Hemoglobin"
          unit="g/dL"
          baseline={baseline?.hbValue ?? null}
          endline={endline?.hbValue ?? null}
        />
        <LabBox
          judul="Zinc"
          unit="µg/dL"
          baseline={baseline?.zincValue ?? null}
          endline={endline?.zincValue ?? null}
        />
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Informasi standar acuan saja. Berat badan dan zinc asupan: AKG (Permenkes 28/2019). Hemoglobin: WHO (anak 6–59
        bln). Zinc darah: IZiNCG (sampel pagi tidak puasa). Zinc asupan adalah kebutuhan makanan per hari, bukan kadar
        darah.
      </p>
    </Card>
  );
}

function LabBox({
  judul,
  unit,
  baseline,
  endline,
}: {
  judul: string;
  unit: string;
  baseline: number | null;
  endline: number | null;
}) {
  const baris = (nama: string, v: number | null) => (
    <p className="text-sm text-slate-900">
      {nama}: {v !== null ? `${v} ${unit}` : "-"}
    </p>
  );
  return (
    <div className="rounded-lg bg-slate-50 p-3">
      <p className="text-xs font-medium text-slate-500">{judul}</p>
      <div className="mt-1 space-y-1">
        {baris("Baseline", baseline)}
        {baris("Endline", endline)}
      </div>
    </div>
  );
}
