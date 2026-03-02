import * as sql from "mssql";

let pool: sql.ConnectionPool | null = null;

export const getPool = async () => {
  try {
    if (pool) return pool;
    const dbConfig: sql.config = {
      user: process.env.DB_USER as string,
      password: process.env.DB_PASSWORD as string,
      server: process.env.DB_SERVER as string,
      database: process.env.DB_NAME as string,
      options: {
        encrypt: false,
        trustServerCertificate: true,
        enableArithAbort: true,
      },
      pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000,
      },
    };

    pool = await sql.connect(dbConfig);
    console.log("Database connected successfully");
    return pool;
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};
