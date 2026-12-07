import jwt from "jsonwebtoken";
import { logger } from "../utils/logger.js";

export interface LeadSheetPayload {
  id: string;
  fullName: string;
  countryCode: string;
  phone: string;
  email?: string | null;
  city?: string | null;
  preferredDate?: string | null;
  sourcePage?: string | null;
  createdAt: Date;
}

export interface SheetSyncResult {
  synced: boolean;
  reason?: string;
}

export interface SheetLeadRow {
  createdAt: string;
  id: string;
  fullName: string;
  countryCode: string;
  phone: string;
  email: string;
  city: string;
  preferredDate: string;
  sourcePage: string;
}

interface CachedToken {
  accessToken: string;
  expiresAtMs: number;
}

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";

export const SHEET_HEADERS = [
  "Created At",
  "Lead ID",
  "Full Name",
  "Country Code",
  "Phone",
  "Email",
  "City / Location",
  "Preferred Consultation Date",
  "Source Page",
];

let tokenCache: CachedToken | null = null;
let headersVerified = false;

/**
 * Returns the list of required Google Sheets environment variables that are unset.
 */
export function getMissingGoogleSheetsEnvVars(): string[] {
  const missing: string[] = [];
  if (!process.env.GOOGLE_SHEET_ID?.trim()) missing.push("GOOGLE_SHEET_ID");
  if (!process.env.GOOGLE_CLIENT_EMAIL?.trim()) missing.push("GOOGLE_CLIENT_EMAIL");
  if (!process.env.GOOGLE_PRIVATE_KEY?.trim()) missing.push("GOOGLE_PRIVATE_KEY");
  return missing;
}

function getGoogleSheetsConfig() {
  const sheetId = process.env.GOOGLE_SHEET_ID?.trim();
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL?.trim();
  const rawPrivateKey = process.env.GOOGLE_PRIVATE_KEY?.trim();
  const sheetName = process.env.GOOGLE_SHEET_NAME?.trim() || "Sheet1";

  if (!sheetId || !clientEmail || !rawPrivateKey) {
    return null;
  }

  // Handle escaped "\n" sequences common in .env files
  const privateKey = rawPrivateKey.replace(/\\n/g, "\n");
  return { sheetId, clientEmail, privateKey, sheetName };
}

export function isGoogleSheetsConfigured(): boolean {
  return getGoogleSheetsConfig() !== null;
}

async function getAccessToken(
  clientEmail: string,
  privateKey: string
): Promise<string> {
  const now = Date.now();
  if (tokenCache && tokenCache.expiresAtMs - 60_000 > now) {
    return tokenCache.accessToken;
  }

  let assertion: string;
  try {
    assertion = jwt.sign(
      {
        iss: clientEmail,
        scope: SHEETS_SCOPE,
        aud: GOOGLE_TOKEN_URL,
      },
      privateKey,
      {
        algorithm: "RS256",
        expiresIn: "1h",
      }
    );
  } catch (err) {
    logger.error("Failed to sign Google Service Account JWT", err, {
      clientEmail,
    });
    throw new Error(
      `Invalid Google Service Account private key: ${
        err instanceof Error ? err.message : String(err)
      }`
    );
  }

  const body = new URLSearchParams({
    grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
    assertion,
  });

  const response = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!response.ok) {
    const text = await response.text();
    logger.error("Google OAuth token exchange failed", undefined, {
      status: response.status,
      responseBody: text,
      clientEmail,
    });
    throw new Error(`Google OAuth token error (${response.status}): ${text}`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in?: number;
  };

  tokenCache = {
    accessToken: data.access_token,
    expiresAtMs: now + (data.expires_in ?? 3600) * 1000,
  };

  return data.access_token;
}

/**
 * Formats a Date into Indian Standard Time (Asia/Kolkata, UTC+05:30)
 * as DD/MM/YYYY, HH:MM:SS IST.
 */
export function formatISTTimestamp(date: Date): string {
  const ist = new Date(date.getTime() + 330 * 60 * 1000);
  const dd = String(ist.getUTCDate()).padStart(2, "0");
  const mm = String(ist.getUTCMonth() + 1).padStart(2, "0");
  const yyyy = ist.getUTCFullYear();
  const hh = String(ist.getUTCHours()).padStart(2, "0");
  const min = String(ist.getUTCMinutes()).padStart(2, "0");
  const ss = String(ist.getUTCSeconds()).padStart(2, "0");
  return `${dd}/${mm}/${yyyy}, ${hh}:${min}:${ss} IST`;
}

/**
 * Formats a lead record into a flat Google Sheets row.
 * Exported for unit testing.
 */
export function formatLeadRow(lead: LeadSheetPayload): string[] {
  return [
    formatISTTimestamp(lead.createdAt),
    lead.id,
    lead.fullName,
    lead.countryCode,
    lead.phone,
    lead.email ?? "",
    lead.city ?? "",
    lead.preferredDate ?? "",
    lead.sourcePage ?? "",
  ];
}

async function ensureSheetHeaders(
  sheetId: string,
  sheetName: string,
  accessToken: string
): Promise<void> {
  if (headersVerified) return;

  const headerRange = `${sheetName}!A1:I1`;
  const readUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    sheetId
  )}/values/${encodeURIComponent(headerRange)}`;

  const readRes = await fetch(readUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!readRes.ok) {
    const text = await readRes.text();
    logger.warn("Failed to read Google Sheet header row", {
      status: readRes.status,
      sheetName,
      responseBody: text,
    });
    return;
  }

  const readData = (await readRes.json()) as { values?: string[][] };
  const firstRow = readData.values?.[0];
  if (!firstRow || firstRow.length === 0) {
    const writeUrl = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
      sheetId
    )}/values/${encodeURIComponent(headerRange)}?valueInputOption=RAW`;

    const writeRes = await fetch(writeUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: [SHEET_HEADERS] }),
    });

    if (!writeRes.ok) {
      const text = await writeRes.text();
      logger.warn("Failed to write Google Sheet header row", {
        status: writeRes.status,
        sheetName,
        responseBody: text,
      });
      return;
    }
  }
  headersVerified = true;
}

/**
 * Appends a lead record to the configured Google Sheet.
 * Returns { synced: false, reason } when credentials are omitted.
 */
export async function appendLeadToSheet(
  lead: LeadSheetPayload
): Promise<SheetSyncResult> {
  const config = getGoogleSheetsConfig();
  if (!config) {
    const missing = getMissingGoogleSheetsEnvVars();
    logger.warn("Google Sheets append skipped due to missing env vars", {
      missingEnvVars: missing,
      leadId: lead.id,
    });
    return {
      synced: false,
      reason: `Missing Google Sheets env vars: ${missing.join(", ")}`,
    };
  }

  const accessToken = await getAccessToken(
    config.clientEmail,
    config.privateKey
  );

  await ensureSheetHeaders(config.sheetId, config.sheetName, accessToken);

  const range = `${config.sheetName}!A:I`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    config.sheetId
  )}/values/${encodeURIComponent(range)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      values: [formatLeadRow(lead)],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    logger.error("Google Sheets append API returned error", undefined, {
      status: response.status,
      sheetName: config.sheetName,
      leadId: lead.id,
      responseBody: text,
    });
    throw new Error(`Google Sheets append error (${response.status}): ${text}`);
  }

  return { synced: true };
}

/**
 * Reads the most recent leads directly from the configured Google Sheet.
 */
export async function listLeadsFromSheet(limit = 50): Promise<SheetLeadRow[]> {
  const config = getGoogleSheetsConfig();
  if (!config) {
    const missing = getMissingGoogleSheetsEnvVars();
    throw new Error(
      `Missing Google Sheets env vars: ${missing.join(", ")}`
    );
  }

  const accessToken = await getAccessToken(
    config.clientEmail,
    config.privateKey
  );

  const range = `${config.sheetName}!A2:I`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    config.sheetId
  )}/values/${encodeURIComponent(range)}`;

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    const text = await response.text();
    logger.error("Google Sheets read API returned error", undefined, {
      status: response.status,
      sheetName: config.sheetName,
      responseBody: text,
    });
    throw new Error(`Google Sheets read error (${response.status}): ${text}`);
  }

  const data = (await response.json()) as { values?: string[][] };
  const rows = data.values ?? [];

  return rows
    .slice(-limit)
    .reverse()
    .map((cols) => ({
      createdAt: cols[0] ?? "",
      id: cols[1] ?? "",
      fullName: cols[2] ?? "",
      countryCode: cols[3] ?? "",
      phone: cols[4] ?? "",
      email: cols[5] ?? "",
      city: cols[6] ?? "",
      preferredDate: cols[7] ?? "",
      sourcePage: cols[8] ?? "",
    }));
}
