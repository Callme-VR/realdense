/// <reference types="bun" />
import { describe, expect, it } from "bun:test";
import { createLeadSchema } from "../../routes/leads.js";
import {
  appendLeadToSheet,
  formatLeadRow,
  getMissingGoogleSheetsEnvVars,
  isGoogleSheetsConfigured,
  listLeadsFromSheet,
} from "../../services/googleSheets.js";
import { serializeError } from "../../utils/logger.js";
import app from "../../index.js";

describe("createLeadSchema", () => {
  it("accepts minimal hero callback payload with default country code", () => {
    const result = createLeadSchema.safeParse({
      fullName: "Rahul Sharma",
      phone: "9876543210",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.countryCode).toBe("+91");
    }
  });

  it("accepts full GetInTouch and Inquiry payload with optional message", () => {
    const result = createLeadSchema.safeParse({
      fullName: "Priya Verma",
      countryCode: "+91",
      phone: "9876543210",
      email: "priya@example.com",
      city: "Delhi",
      preferredDate: "2026-12-15",
      sourcePage: "/#inquiry",
      message: "Looking for ultra-dense transplant pricing.",
    });

    expect(result.success).toBe(true);
  });

  it("accepts Inquiry Form payload with optional message", () => {
    const result = createLeadSchema.safeParse({
      fullName: "Aarav Mehta",
      countryCode: "+91",
      phone: "9876543210",
      email: "aarav@example.com",
      message: "Looking for Ultra-Dense hair transplant details.",
      sourcePage: "/#inquiry",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid phone or short name", () => {
    const result = createLeadSchema.safeParse({
      fullName: "A",
      phone: "123",
    });

    expect(result.success).toBe(false);
  });
});

describe("googleSheets service", () => {
  it("formats lead into a 9-column row matching Sheet1!A:I", () => {
    const createdAt = new Date("2026-12-01T10:00:00.000Z");
    const row = formatLeadRow({
      id: "lead_123",
      fullName: "Amit Kumar",
      countryCode: "+91",
      phone: "9988776655",
      email: null,
      city: "Mumbai",
      preferredDate: null,
      sourcePage: "/services/fue",
      createdAt,
    });

    expect(row).toEqual([
      "01/12/2026, 15:30:00 IST",
      "lead_123",
      "Amit Kumar",
      "+91",
      "9988776655",
      "",
      "Mumbai",
      "",
      "/services/fue",
    ]);
  });

  it("gracefully skips append when Google Sheets env vars are absent", async () => {
    const prevId = process.env.GOOGLE_SHEET_ID;
    const prevEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const prevKey = process.env.GOOGLE_PRIVATE_KEY;

    delete process.env.GOOGLE_SHEET_ID;
    delete process.env.GOOGLE_CLIENT_EMAIL;
    delete process.env.GOOGLE_PRIVATE_KEY;

    expect(isGoogleSheetsConfigured()).toBe(false);

    const result = await appendLeadToSheet({
      id: "lead_1",
      fullName: "Test User",
      countryCode: "+91",
      phone: "9999999999",
      createdAt: new Date(),
    });

    expect(result.synced).toBe(false);
    expect(result.reason).toBeDefined();

    await expect(listLeadsFromSheet()).rejects.toThrow();

    if (prevId !== undefined) process.env.GOOGLE_SHEET_ID = prevId;
    if (prevEmail !== undefined) process.env.GOOGLE_CLIENT_EMAIL = prevEmail;
    if (prevKey !== undefined) process.env.GOOGLE_PRIVATE_KEY = prevKey;
  });
});

describe("backend error logging and handlers", () => {
  it("serializes Error instances with stack and safely handles circular values", () => {
    const err = new Error("Boom");
    const serialized = serializeError(err);
    expect(serialized.name).toBe("Error");
    expect(serialized.message).toBe("Boom");
    expect(serialized.stack).toContain("Boom");

    const circular: Record<string, unknown> = {};
    circular.self = circular;
    const circularSerialized = serializeError(circular);
    expect(circularSerialized.name).toBe("NonErrorThrown");
    expect(circularSerialized.message).toBe("[object Object]");
  });

  it("reports missing Google Sheets env var names", () => {
    const prevId = process.env.GOOGLE_SHEET_ID;
    delete process.env.GOOGLE_SHEET_ID;

    expect(getMissingGoogleSheetsEnvVars()).toContain("GOOGLE_SHEET_ID");

    if (prevId !== undefined) process.env.GOOGLE_SHEET_ID = prevId;
  });

  it("returns structured JSON with requestId for 404 and invalid JSON payloads", async () => {
    const server = app.listen(0);
    try {
      const address = server.address();
      if (!address || typeof address === "string") {
        throw new Error("Expected numeric port");
      }
      const baseUrl = `http://127.0.0.1:${address.port}`;

      const notFoundRes = await fetch(`${baseUrl}/does-not-exist`);
      const notFoundJson = (await notFoundRes.json()) as {
        success: boolean;
        requestId?: string;
        error: string;
      };
      expect(notFoundRes.status).toBe(404);
      expect(notFoundJson.success).toBe(false);
      expect(notFoundJson.requestId).toBeDefined();

      const badJsonRes = await fetch(`${baseUrl}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{bad-json",
      });
      const badJsonBody = (await badJsonRes.json()) as {
        success: boolean;
        requestId?: string;
        error: string;
      };
      expect(badJsonRes.status).toBe(400);
      expect(badJsonBody.success).toBe(false);
      expect(badJsonBody.error).toBe("Invalid JSON payload");
      expect(badJsonBody.requestId).toBeDefined();
    } finally {
      server.close();
    }
  });
});
