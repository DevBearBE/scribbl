export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export const fetcher = async <T>(
  path: string,
  requestConfig?: RequestInit,
): Promise<T> => {
  const response = await fetch(path, {
    ...requestConfig,
    headers: {
      ...(requestConfig?.body ? { "Content-Type": "application/json" } : {}),
      ...requestConfig?.headers,
    },
  });

  if (!response.ok) throw new ApiError(response.status, response.statusText);

  if (response.status === 204) return undefined as T;

  return response.json();
};
