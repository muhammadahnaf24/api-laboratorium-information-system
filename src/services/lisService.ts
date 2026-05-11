import { getPool } from "../config/database";
import { IHeaderLIS } from "../schemas/lisSchema";
import { logger } from "../utils/logger";
import { responseSuccess } from "../utils/responseHelper";
import { AppError } from "../utils/appError";
import * as sql from "mssql";

export const createLIS = async (data: IHeaderLIS) => {
  const existingData = await findByNoTrans(data.no_trans);
  if (existingData) {
    throw new AppError(
      409,
      "Data dengan nomor transaksi ini sudah ada (duplicate).",
    );
  }

  const pool = await getPool();
  const transaction = pool.transaction();

  logger.info("Starting LIS data creation", {
    no_trans: data.no_trans,
    no_lab: data.no_lab,
    nama: data.nama,
    total_parameters: data.Data.length,
  });

  try {
    await transaction.begin();

    logger.debug("Inserting LIS Header", { no_trans: data.no_trans });

    const insertRequest = new sql.Request(transaction);
    await insertRequest
      .input("no_trans", sql.VarChar(255), data.no_trans)
      .input("no_lab", data.no_lab)
      .input("nama", data.nama)
      .input("no_rm", data.no_rm)
      .input("lahir_tgl", data.lahir_tgl)
      .input("jnskelamin", data.jnskelamin)
      .input("dokter_pengantar", data.dokter_pengantar)
      .input("user_release", data.user_release)
      .input("id_practitioner", data.id_practitioner)
      .input("ruang", data.ruang)
      .input("address", data.address)
      .input("tgl_periksa", data.tgl_periksa)
      .input("selesai", data.selesai).query(`
        INSERT INTO _Lab_LIS_H (
          vc_noTrans, vc_noLab, vc_namaPasien, vc_noRm, vc_tglLahir, vc_jnskelamin,
          vc_dokterPengantar, vc_user_release,vc_id_practitioner, vc_ruang, vc_alamat, vc_tglPeriksa, vc_tglSelesai, dt_created_at
        ) VALUES (
          @no_trans, @no_lab, @nama, @no_rm, @lahir_tgl, @jnskelamin,
          @dokter_pengantar, @user_release, @id_practitioner, @ruang, @address, @tgl_periksa, @selesai, GETDATE()
        )
      `);

    logger.debug("LIS Header inserted successfully", {
      no_trans: data.no_trans,
    });

    logger.debug("Inserting LIS Detail records", {
      no_trans: data.no_trans,
      count: data.Data.length,
    });

    const table = new sql.Table("_Lab_LIS_D");
    table.columns.add("vc_noTrans", sql.VarChar(255), { nullable: false });
    table.columns.add("vc_namaParam", sql.VarChar);
    table.columns.add("vc_hasil", sql.VarChar);
    table.columns.add("vc_satuan", sql.VarChar);
    table.columns.add("vc_n_rujukan", sql.VarChar);
    table.columns.add("vc_metoda", sql.VarChar);
    table.columns.add("vc_grup", sql.VarChar);
    table.columns.add("vc_codeLoinc", sql.VarChar);
    table.columns.add("vc_displayLoinc", sql.VarChar);
    table.columns.add("vc_codeSnomed", sql.VarChar);
    table.columns.add("vc_displaySnomed", sql.VarChar);

    for (const item of data.Data) {
      table.rows.add(
        data.no_trans,
        item.nama_parameter || "",
        item.hasil || "",
        item.satuan || "",
        item.n_rujukan || "",
        item.metoda || "",
        item.grup || "",
        item.code_loinc || "",
        item.display_loinc || "",
        // item.code_snomed || "",
        // item.display_snomed || "",
      );
    }

    const bulkRequest = new sql.Request(transaction);
    await bulkRequest.bulk(table);

    logger.debug("All LIS Detail records inserted", {
      no_trans: data.no_trans,
    });

    await transaction.commit();

    logger.info("LIS data creation completed successfully", {
      no_trans: data.no_trans,
      no_lab: data.no_lab,
      total_parameters: data.Data.length,
    });

    return responseSuccess("Data berhasil disimpan", 200);
  } catch (error) {
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (e) {
        /* ignore rollback error */
      }
    }
    logger.error("Failed to create LIS data", {
      no_trans: data.no_trans,
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    });
    throw error;
  }
};

export const findByNoTrans = async (
  no_trans: string,
): Promise<IHeaderLIS | null> => {
  const pool = await getPool();

  logger.info("Finding LIS data by no_trans", { no_trans });

  try {
    const headerResult = await pool
      .request()
      .input("no_trans", no_trans)
      .query("SELECT * FROM _Lab_LIS_H WHERE vc_noTrans = @no_trans");

    if (headerResult.recordset.length === 0) {
      logger.warn("LIS Header not found", { no_trans });
      return null;
    }

    const header = headerResult.recordset[0];

    const detailResult = await pool
      .request()
      .input("no_trans", no_trans)
      .query("SELECT * FROM _Lab_LIS_D WHERE vc_noTrans = @no_trans");

    logger.info("LIS data found successfully", {
      no_trans,
      total_parameters: detailResult.recordset.length,
    });

    return {
      no_trans: header.vc_noTrans,
      no_lab: header.vc_noLab,
      nama: header.vc_namaPasien,
      no_rm: header.vc_noRm,
      lahir_tgl: header.vc_tglLahir,
      jnskelamin: header.vc_jnskelamin,
      dokter_pengantar: header.vc_dokterPengantar,
      user_release: header.vc_user_release,
      id_practitioner: header.vc_id_practitioner,
      ruang: header.vc_ruang,
      address: header.vc_alamat,
      tgl_periksa: header.vc_tglPeriksa,
      selesai: header.vc_tglSelesai,
      Data: detailResult.recordset,
    };
  } catch (error) {
    logger.error("Error finding LIS data", {
      no_trans,
      error: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined,
    });
    throw error;
  }
};
