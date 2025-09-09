const BASE_URL = 'https://jsonplaceholder.typicode.com';


type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';


async function request<T>(path: string, method: HttpMethod = 'GET', body?: unknown): Promise<T> {
const res = await fetch(`${BASE_URL}${path}`, {
method,
headers: { 'Content-Type': 'application/json; charset=UTF-8' },
body: body ? JSON.stringify(body) : undefined,
});
if (!res.ok) throw new Error(`HTTP ${res.status} – ${res.statusText}`);
// JSONPlaceholder DELETE çağrıları boş dönebilir; bunu tolere edelim
try { return (await res.json()) as T; } catch { return undefined as T; }
}


export const api = {
get: <T,>(path: string) => request<T>(path, 'GET'),
post: <T,>(path: string, body: unknown) => request<T>(path, 'POST', body),
put: <T,>(path: string, body: unknown) => request<T>(path, 'PUT', body),
patch: <T,>(path: string, body: unknown) => request<T>(path, 'PATCH', body),
delete: (path: string) => request<void>(path, 'DELETE'),
};