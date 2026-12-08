import { NextRequest, NextResponse } from "next/server";

function getBackendBaseUrl(): string {
  const configured =
    process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "";
  if (configured.trim()) {
    return configured.trim().replace(/\/+$/, "");
  }
  return process.env.NODE_ENV === "development"
    ? "http://localhost:3001"
    : "https://realdense-h4g6.vercel.app";
}

async function forwardRequest(
  path: string,
  init: RequestInit
): Promise<Response> {
  const primaryBase = getBackendBaseUrl();

  try {
    return await fetch(`${primaryBase}${path}`, init);
  } catch (err) {
    // In local dev, fall back to localhost:3001 if remote API_URL is unreachable
    if (
      process.env.NODE_ENV === "development" &&
      primaryBase !== "http://localhost:3001"
    ) {
      return await fetch(`http://localhost:3001${path}`, init);
    }
    throw err;
  }
}

async function parseUpstreamResponse(upstream: Response) {
  const text = await upstream.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return {
      success: upstream.ok,
      error: text || `Backend returned status ${upstream.status}`,
    };
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }

  try {
    const upstream = await forwardRequest("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await parseUpstreamResponse(upstream);
    return NextResponse.json(data, { status: upstream.status });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error:
          err instanceof Error
            ? `Unable to reach backend service: ${err.message}`
            : "Unable to reach backend service",
      },
      { status: 502 }
    );
  }
}

export async function GET() {
  try {
    const upstream = await forwardRequest("/api/leads", {
      method: "GET",
      cache: "no-store",
    });

    const data = await parseUpstreamResponse(upstream);
    return NextResponse.json(data, { status: upstream.status });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error:
          err instanceof Error
            ? `Unable to reach backend service: ${err.message}`
            : "Unable to reach backend service",
      },
      { status: 502 }
    );
  }
}
