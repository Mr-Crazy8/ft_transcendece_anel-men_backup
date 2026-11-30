import { api } from "../utils/api";

const BASE_URL = '/api';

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

    
   { /** */ }
    const config: RequestInit = {
        ...options,
        headers: {
            'Content-Type' : 'application/json',
            ...options.headers,
        }, 
        credentials:  'include',
    };
     { /** */ }


     { /** */ }
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
     { /** */ }
    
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

