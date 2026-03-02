export interface Pagination {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  links?: {
    first: string | null;
    prev: string | null;
    next: string | null;
    last: string | null;
  };
}
