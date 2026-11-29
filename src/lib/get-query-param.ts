function getQueryParam<T extends { query?: string | string[] }>(params: T): string | undefined {
  const queryParam = params.query;

  return Array.isArray(queryParam) ? queryParam[0] : queryParam;
}

export default getQueryParam;
