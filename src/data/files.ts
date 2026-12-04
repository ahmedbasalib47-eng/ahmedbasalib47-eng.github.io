/** Original software files offered for download on each project page.
 *  Put the file in public/files/ and add one line here. Labels have three languages. */
import type { T } from './site';
export type SourceFile = { file: string; ext: string; app: string; label: T };
const model: T = { en: 'Building model', id: 'Model bangunan', ar: 'نموذج المبنى' };
export const sourceFiles: Record<string, SourceFile[]> = {
  P01: [
    { file: 'P01_Five-Storey_Building_AutoCAD.dwg', ext: 'DWG', app: 'AutoCAD 2027', label: { en: 'Drawings', id: 'Gambar kerja', ar: 'اللوحات' } },
    { file: 'P01_Five-Storey_Building_Revit.rvt', ext: 'RVT', app: 'Revit 2027', label: model },
    { file: 'P01_Five-Storey_Building_SAP2000.sdb', ext: 'SDB', app: 'SAP2000 v27', label: { en: 'Structural model', id: 'Model struktur', ar: 'النموذج الإنشائي' } },
  ],
  P02: [
    { file: 'P02_Villa_AutoCAD.dwg', ext: 'DWG', app: 'AutoCAD', label: { en: 'Drawings', id: 'Gambar kerja', ar: 'اللوحات' } },
    { file: 'P02_Villa_Revit.rte', ext: 'RTE', app: 'Revit', label: model },
  ],
};
