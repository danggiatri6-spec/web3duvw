export interface ApiClientOptions { baseUrl: string; getAccessToken?: () => Promise<string | null>; }
export function createApiClient(options: ApiClientOptions) {
  const baseUrl = options.baseUrl.endsWith("/") ? options.baseUrl : `${options.baseUrl}/`;
  return { async get<T>(path: string): Promise<T> {
    const token = await options.getAccessToken?.();
    const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
    const response = await fetch(new URL(normalizedPath, baseUrl), { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (!response.ok) throw new Error(`API request failed: ${response.status}`);
    return response.json() as Promise<T>;
  } };
}
