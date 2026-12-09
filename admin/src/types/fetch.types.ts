export interface QueryParams {
  _q?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}

export interface ResponseData {
  id: number;
  documentId: string;
  createdAt: string;
}

export interface ResponseMeta {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface PaginatedResponse<T extends ResponseData> {
  data: T[];
  meta: ResponseMeta;
}

export interface FetchState {
  loading: boolean;
  error?: {
    status?: number;
    message: string;
  };
}
