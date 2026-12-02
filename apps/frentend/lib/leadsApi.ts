export interface CreateLeadInput {
  fullName: string;
  countryCode?: string;
  phone: string;
  email?: string;
  city?: string;
  preferredDate?: string;
  sourcePage?: string;
  message?: string;
}

export interface CreateLeadResponse {
  success: boolean;
  dbSaved?: boolean;
  sheetSynced?: boolean;
  error?: string;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ||
  "http://localhost:3001";

/**
 * Submits a patient lead or consultation form to the Express backend,
 * which saves to Neon PostgreSQL and appends to Google Sheets.
 */
export async function submitLead(
  payload: CreateLeadInput
): Promise<CreateLeadResponse> {
  const sourcePage =
    payload.sourcePage ??
    (typeof window !== "undefined" ? window.location.pathname : undefined);

  const response = await fetch(`${API_BASE_URL}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: payload.fullName.trim(),
      countryCode: payload.countryCode?.trim() || "+91",
      phone: payload.phone.trim(),
      email: payload.email?.trim() || "",
      city: payload.city?.trim() || "",
      preferredDate: payload.preferredDate?.trim() || "",
      sourcePage: sourcePage || "",
      message: payload.message?.trim() || "",
    }),
  });

  const data = (await response.json().catch(() => ({}))) as CreateLeadResponse;

  if (!response.ok || !data.success) {
    throw new Error(data.error || "Unable to submit your request right now.");
  }

  return data;
}
