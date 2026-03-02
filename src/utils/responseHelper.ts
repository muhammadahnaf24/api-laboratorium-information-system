import { Pagination } from "../@types";

export const responseSuccess = (
  message: string,
  code: number = 200,
  data?: any,
  pagination?: Pagination,
) => {
  return {
    metadata: {
      code: code,
      message,
    },
    response: {
      tanggal: new Date().toLocaleString(),
      ...(data !== undefined && { data }),
    },
    ...(pagination && { pagination }),
  };
};

export const responseError = (
  message: string,
  code: number = 400,
  errors?: any,
) => {
  return {
    ...(errors && { errors: Array.isArray(errors) ? errors : [errors] }),
    metadata: {
      code: code,
      message: message,
    },
    response: {
      tanggal: new Date().toLocaleString(),
    },
  };
};
