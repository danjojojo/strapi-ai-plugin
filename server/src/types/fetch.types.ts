export interface QueryParams {
  _q: string;
  sort: string;
  page: number;
  pageSize: number;
}

export interface UrlParams {
  chatUid: string;
}

export interface RequestParams {
  query: QueryParams;
  params?: UrlParams;
}
