"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeaderLISSchema = exports.DataLISSchema = void 0;
const zod_1 = require("zod");
exports.DataLISSchema = zod_1.z.object({
    nama_parameter: zod_1.z.string(),
    hasil: zod_1.z.string(),
    satuan: zod_1.z.string(),
    n_rujukan: zod_1.z.string(),
    metoda: zod_1.z.string(),
    grup: zod_1.z.string(),
    code_loinc: zod_1.z.string(),
    display_loinc: zod_1.z.string(),
    code_snomed: zod_1.z.string(),
    display_snomed: zod_1.z.string(),
});
exports.HeaderLISSchema = zod_1.z.object({
    no_trans: zod_1.z.string(),
    no_lab: zod_1.z.string(),
    nama: zod_1.z.string(),
    no_rm: zod_1.z.string(),
    lahir_tgl: zod_1.z.string(),
    jnskelamin: zod_1.z.string(),
    dokter_pengantar: zod_1.z.string(),
    ruang: zod_1.z.string(),
    address: zod_1.z.string(),
    tgl_periksa: zod_1.z.string(),
    selesai: zod_1.z.string(),
    Data: zod_1.z.array(exports.DataLISSchema),
});
