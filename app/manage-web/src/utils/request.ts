import { ResultCode } from "@lib/common/consts/result";
import type { Result } from "@lib/common/dto/result";
import { InternalException } from "@lib/common/exceptions/internal-exception";

interface RequestOptions extends Omit<RequestInit, 'body'> {
    body?: unknown;
}

export async function request<T>(url: string, options: RequestOptions = {}): Promise<Result<T>> {
    const { body, ...init } = options;
    const headers = new Headers(init.headers);
    headers.set('content-type', 'application/json');
    const token = localStorage.getItem('token');

    if (token) {
        headers.set('authorization', token);
    }

    const response = await fetch(url, {
        ...init,
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: init.signal ?? AbortSignal.timeout(30000),
    });
    const result = await response.json() as Result<T>;

    if (response.status >= 200 && response.status < 300) {
        if (result.code === ResultCode.AuthFailed.code) {
            localStorage.removeItem('token');
            window.location.href = '/user/login';
            throw new InternalException(result.code, result.message);
        }

        return result;
    }

    throw new InternalException(result.code, result.message);
}

export function searchParams<T>(params: T): string {
    const urlSearchParams = new URLSearchParams();
    Object.entries(params as Record<string, unknown>).forEach(([key, value]) => {
        if (value != null) {
            urlSearchParams.append(key as string, value as string);
        }
    });
    return urlSearchParams.toString();
}

export async function fetcher(...args: Parameters<typeof fetch>) {
    console.log(args);
    const [input, init] = args;
    const headers = new Headers(init?.headers);

    headers.set('content-type', 'application/json');

    const token = localStorage.getItem('token');
    if (token) {
        headers.set('authorization', token);
    }

    const res = await fetch(input, { ...init, headers });
    const result = await res.json();
    return result.data;
}
