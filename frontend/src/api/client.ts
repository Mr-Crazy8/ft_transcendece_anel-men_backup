import { getAccessToken, refreshSession } from '../utils/api'

const BASE_URL = '/api';

// Endpoints that must not spawn a silent refresh+retry (a 401 there is final).
const SKIP_REFRESH = ['/auth/login', '/auth/register', '/auth/refresh'];

export class ApiError extends Error {

    status: number;
    data: any;
    
    constructor(status: number, message: string, data?: any) {
        super(message);
        {/** super(message) : Calls the parent Error constructor to set up the default error message and stack trace */}
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }

}


async function request<T>(endpoint: string, options: RequestInit = {}) : Promise<T> {

   { /** Builds a fresh config each attempt so the Authorization header is re-read */ }
    const buildConfig = (): RequestInit => {
        const headers: Record<string, string> = {
            'Content-Type' : 'application/json',
            ...(options.headers as Record<string, string> | undefined),
        };
        // ── CHANGED: carry the Stack A access token on every request.
        const token = getAccessToken();
        if (token)
            headers['Authorization'] = `Bearer ${token}`;
        return { ...options, headers, credentials: 'include' };
    };


    let response = await fetch(`${BASE_URL}${endpoint}`, buildConfig());

    // ── CHANGED: on 401, refresh once (via /auth/refresh) and replay the request.
    if (response.status === 401 && !SKIP_REFRESH.some((p) => endpoint.startsWith(p))) {
        const refreshed = await refreshSession();
        if (refreshed)
            response = await fetch(`${BASE_URL}${endpoint}`, buildConfig());
    }

     { /** */ }
    if (response.status === 204)
        return null as T;
     { /** */ }

     { /** */ }
    const data = await response.json().catch(() => null);
     { /** */ }

     { /** */ }
    if (!response.ok) {
        const errorMessage = data?.detail || response.statusText || 'An error occurred';
        throw new ApiError(response.status, errorMessage, data);
    }
     { /** */ }

    { /** */ }
    return data as T;
     { /** */ }
}


export const client = {
    get: <T>(endpoint: string, options?: RequestInit) =>
        request<T>(endpoint, {...options, method: 'GET'}),

    post: <T>(endpoint: string, body?: any, options?: RequestInit) =>
        request<T>(endpoint, {
            ...options,
            method: 'POST',
            body: body ? JSON.stringify(body) : undefined,
        }),

    put: <T>(endpoint: string, body?: any, options?: RequestInit) =>
        request<T>(endpoint, {
            ...options,
            method: 'PUT',
            body: body ? JSON.stringify(body) : undefined,
        }),

    delete: <T>(endpoint: string, options?: RequestInit) =>
        request<T>(endpoint, { ...options, method: 'DELETE'}),

};
