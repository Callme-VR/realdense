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
  sheetSynced?: boolean;
  error?: string;
}

/**
 * Submits a patient lead or consultation form to the same-origin Next.js API
 * route (/api/leads), which forwards it to the Express + Google Sheets backend.
 */
export async function submitLead(
  payload: CreateLeadInput
): Promise<CreateLeadResponse> {
  const sourcePage =
    payload.sourcePage ??
    (typeof window !== "undefined" ? window.location.pathname : undefined);

  let response: Response;
  try {
    response = await fetch("/api/leads", {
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
  } catch {
    throw new Error(
      "Unable to reach the server. Please check your connection and try again."
    );
  }

  const data = (await response.json().catch(() => ({}))) as CreateLeadResponse;

  if (!response.ok || !data.success) {
    throw new Error(data.error || "Unable to submit your request right now.");
  }

  return data;
}
