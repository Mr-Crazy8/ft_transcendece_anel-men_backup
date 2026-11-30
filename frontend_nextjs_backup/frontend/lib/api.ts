import { encryptEnvelope, invalidatePublicKey } from "./crypto";

const BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

export type User = {
  id: number;
  username: string;
  email: string;
};

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

type FastApiValidationItem = {
  loc?: (string | number)[];
  msg?: string;
};

function formatError(raw: unknown, fallback: string): string {
  if (raw == null) return fallback;
  if (typeof raw === "string") return raw;
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) {
          const v = item as FastApiValidationItem;
          const loc = Array.isArray(v.loc)
            ? v.loc.filter((p) => p !== "body").join(".")
            : "";
          const msg = String(v.msg ?? "");
          return loc ? `${loc}: ${msg}` : msg;
        }
        return JSON.stringify(item);
      })
      .join("; ");
  }
  if (typeof raw === "object") return JSON.stringify(raw);
  return String(raw);
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const body = data as { detail?: unknown; message?: unknown } | null | undefined;
    const raw = body?.detail ?? body?.message ?? text;
    const message = formatError(raw, `Request failed (${res.status})`);

    if (res.status === 400 && message.includes("decryption failed")) {
      invalidatePublicKey();
    }

    throw new ApiError(message, res.status);
  }

  return data as T;
}

async function postEncrypted<T>(path: string, payload: unknown): Promise<T> {
  const blob = await encryptEnvelope(payload);
  return request<T>(path, {
    method: "POST",
    body: JSON.stringify({ blob }),
  });
}

export const api = {
  register: (body: RegisterPayload) => postEncrypted<User>("/users", body),
  login: (body: LoginPayload) => postEncrypted<User>("/auth/login", body),
  logout: () => request<void>("/auth/logout", { method: "POST" }),
  me: () => request<User>("/auth/me"),
  listUsers: () => request<User[]>("/users"),
};