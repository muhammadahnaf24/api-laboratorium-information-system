import { z } from "zod";

export const DataLISSchema = z.object({
  nama_parameter: z.string(),
  hasil: z.string(),
  satuan: z.string(),
  n_rujukan: z.string(),
  metoda: z.string(),
  grup: z.string(),
  code_loinc: z.string(),
  display_loinc: z.string(),
  // code_snomed: z.string(),
  // display_snomed: z.string(),
});

export const HeaderLISSchema = z.object({
  no_trans: z.string(),
  no_lab: z.string(),
  nama: z.string(),
  no_rm: z.string(),
  lahir_tgl: z.string(),
  jnskelamin: z.string(),
  dokter_pengantar: z.string(),
  user_release: z.string(),
  id_practitioner: z.string(),
  ruang: z.string(),
  address: z.string(),
  tgl_periksa: z.string(),
  selesai: z.string(),
  Data: z.array(DataLISSchema),
});

export type IHeaderLIS = z.infer<typeof HeaderLISSchema>;
export type IDataLIS = z.infer<typeof DataLISSchema>;
