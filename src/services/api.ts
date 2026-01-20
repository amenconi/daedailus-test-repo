/**
 * API Service for making HTTP requests
 * Convention: Services use camelCase with 'Service' naming pattern
 * Convention: Explicit return types on all methods
 */

import type { IApiResponse, IApiError } from '../types/index.js';
import { sleep, MAX_RETRIES, API_TIMEOUT_MS } from '../utils/helpers.js';

export interface IRequestOptions {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
  retries?: number;
}

export interface IApiServiceConfig {
  baseUrl: string;
  defaultHeaders?: Record<string, string>;
}

/**
 * Creates an API service instance
 */
export function createApiService(config: IApiServiceConfig): IApiService {
  const { baseUrl, defaultHeaders = {} } = config;

  async function request<T>(
    endpoint: string,
    options: IRequestOptions
  ): Promise<IApiResponse<T>> {
    const url = `${baseUrl}${endpoint}`;
    const retries = options.retries ?? MAX_RETRIES;
    const timeout = options.timeout ?? API_TIMEOUT_MS;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...defaultHeaders,
      ...options.headers,
    };

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        const response = await fetch(url, {
          method: options.method,
          headers,
          body: options.body ? JSON.stringify(options.body) : undefined,
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const error = (await response.json()) as IApiError;
          throw new ApiError(error.message, error.code, response.status);
        }

        const data = (await response.json()) as T;
        return { data, success: true };
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        if (attempt < retries - 1) {
          await sleep(Math.pow(2, attempt) * 1000); // Exponential backoff
        }
      }
    }

    return {
      data: null as unknown as T,
      success: false,
      message: lastError?.message ?? 'Request failed',
    };
  }

  return {
    get: <T>(endpoint: string, options?: Partial<IRequestOptions>) =>
      request<T>(endpoint, { method: 'GET', ...options }),
    post: <T>(endpoint: string, body: unknown, options?: Partial<IRequestOptions>) =>
      request<T>(endpoint, { method: 'POST', body, ...options }),
    put: <T>(endpoint: string, body: unknown, options?: Partial<IRequestOptions>) =>
      request<T>(endpoint, { method: 'PUT', body, ...options }),
    patch: <T>(endpoint: string, body: unknown, options?: Partial<IRequestOptions>) =>
      request<T>(endpoint, { method: 'PATCH', body, ...options }),
    delete: <T>(endpoint: string, options?: Partial<IRequestOptions>) =>
      request<T>(endpoint, { method: 'DELETE', ...options }),
  };
}

export interface IApiService {
  get: <T>(endpoint: string, options?: Partial<IRequestOptions>) => Promise<IApiResponse<T>>;
  post: <T>(
    endpoint: string,
    body: unknown,
    options?: Partial<IRequestOptions>
  ) => Promise<IApiResponse<T>>;
  put: <T>(
    endpoint: string,
    body: unknown,
    options?: Partial<IRequestOptions>
  ) => Promise<IApiResponse<T>>;
  patch: <T>(
    endpoint: string,
    body: unknown,
    options?: Partial<IRequestOptions>
  ) => Promise<IApiResponse<T>>;
  delete: <T>(endpoint: string, options?: Partial<IRequestOptions>) => Promise<IApiResponse<T>>;
}

/**
 * Custom API Error class
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Default API service instance
export const apiService = createApiService({
  baseUrl: process.env.API_URL ?? 'http://localhost:3000/api',
});
