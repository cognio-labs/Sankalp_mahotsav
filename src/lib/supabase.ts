import "server-only";

/**
 * Minimal Supabase REST (PostgREST) client for the registrations table.
 * Uses the service-role key, so it must only ever run on the server.
 * Only touches `public.mahotsav_registrations` — no other tables.
 */

export const REGISTRATIONS_TABLE = "mahotsav_registrations";

export interface RegistrationInsert {
  reference_id: string;
  seat_number: string;
  full_name: string;
  email: string;
  mobile: string;
  city: string;
  attendees: number;
}

export interface RegistrationRow extends RegistrationInsert {
  id: string;
  created_at: string;
}

export type RegistrationUpdate = Partial<{
  pass_email_status: "pending" | "sent" | "failed";
  pass_email_id: string | null;
  pass_email_error: string | null;
  pass_sent_at: string | null;
}>;

export class SupabaseError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string
  ) {
    super(message);
  }

  /** Postgres unique_violation */
  get isUniqueViolation() {
    return this.code === "23505";
  }
}

function getConfig() {
  const url = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not configured.");
  }
  return { url, key };
}

async function request<T>(
  method: "POST" | "PATCH",
  query: string,
  body: unknown
): Promise<T> {
  const { url, key } = getConfig();
  const res = await fetch(`${url}/rest/v1/${REGISTRATIONS_TABLE}${query}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  const text = await res.text();
  const json = text ? JSON.parse(text) : null;

  if (!res.ok) {
    throw new SupabaseError(
      json?.message || `Supabase request failed (${res.status})`,
      res.status,
      json?.code
    );
  }
  return json as T;
}

export async function insertRegistration(
  row: RegistrationInsert
): Promise<RegistrationRow> {
  const rows = await request<RegistrationRow[]>("POST", "", row);
  return rows[0];
}

export async function updateRegistration(
  id: string,
  patch: RegistrationUpdate
): Promise<void> {
  await request("PATCH", `?id=eq.${encodeURIComponent(id)}`, patch);
}

export interface RegistrationListRow {
  id: string;
  reference_id: string;
  seat_number: string;
  full_name: string;
  email: string;
  mobile: string;
  city: string;
  attendees: number;
  pass_email_status: "pending" | "sent" | "failed";
  created_at: string;
}

const LIST_COLUMNS =
  "id,reference_id,seat_number,full_name,email,mobile,city,attendees,pass_email_status,created_at";

/** All registrations, newest first. Pages through PostgREST's 1000-row cap. */
export async function listRegistrations(): Promise<RegistrationListRow[]> {
  const { url, key } = getConfig();
  const pageSize = 1000;
  const rows: RegistrationListRow[] = [];

  for (let offset = 0; offset < 100_000; offset += pageSize) {
    const res = await fetch(
      `${url}/rest/v1/${REGISTRATIONS_TABLE}?select=${LIST_COLUMNS}&order=created_at.desc,id.desc&limit=${pageSize}&offset=${offset}`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        cache: "no-store",
        signal: AbortSignal.timeout(15_000),
      }
    );
    const json = await res.json().catch(() => null);
    if (!res.ok) {
      throw new SupabaseError(
        json?.message || `Supabase request failed (${res.status})`,
        res.status,
        json?.code
      );
    }
    rows.push(...(json as RegistrationListRow[]));
    if ((json as unknown[]).length < pageSize) break;
  }
  return rows;
}
