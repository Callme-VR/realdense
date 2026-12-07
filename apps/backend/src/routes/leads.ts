import { Router } from "express";
import { z } from "zod";
import {
  appendLeadToSheet,
  listLeadsFromSheet,
  type LeadSheetPayload,
} from "../services/googleSheets.js";
import { logger } from "../utils/logger.js";

export const createLeadSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters").max(120),
  countryCode: z.string().trim().min(1).max(10).default("+91"),
  phone: z
    .string()
    .trim()
    .min(6, "Phone number is too short")
    .max(20, "Phone number is too long"),
  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  preferredDate: z.string().trim().max(40).optional().or(z.literal("")),
  sourcePage: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

const leadsRouter = Router();

/**
 * POST /api/leads
 * 1. Validates payload with Zod
 * 2. Appends the lead row directly to Google Sheets
 */
leadsRouter.post("/", async (req, res) => {
  const requestId = String(res.locals.requestId ?? "unknown");
  const parsed = createLeadSchema.safeParse(req.body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    logger.warn("Lead validation failed", {
      requestId,
      invalidFields: Object.keys(fieldErrors),
      sourcePage:
        typeof req.body?.sourcePage === "string" ? req.body.sourcePage : undefined,
    });
    return res.status(400).json({
      success: false,
      requestId,
      error: "Validation failed",
      details: fieldErrors,
    });
  }

  const input = parsed.data;
  const formattedSourcePage = input.message
    ? `${input.sourcePage || "/"} | Msg: ${input.message}`
    : input.sourcePage || null;

  const leadRecord: LeadSheetPayload = {
    id: `lead_${Date.now()}`,
    fullName: input.fullName,
    countryCode: input.countryCode,
    phone: input.phone,
    email: input.email || null,
    city: input.city || null,
    preferredDate: input.preferredDate || null,
    sourcePage: formattedSourcePage,
    createdAt: new Date(),
  };

  try {
    const sheetResult = await appendLeadToSheet(leadRecord);

    if (!sheetResult.synced) {
      logger.error("Lead sync rejected: Google Sheets not configured", undefined, {
        requestId,
        leadId: leadRecord.id,
        reason: sheetResult.reason,
      });
      return res.status(500).json({
        success: false,
        requestId,
        error: sheetResult.reason || "Google Sheets integration is not configured",
      });
    }

    logger.info("Lead synced to Google Sheets", {
      requestId,
      leadId: leadRecord.id,
      sourcePage: input.sourcePage || "/",
    });

    return res.status(201).json({
      success: true,
      requestId,
      lead: { ...leadRecord, sheetSynced: true },
      sheetSynced: true,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger.error("Google Sheets sync failed while saving lead", err, {
      requestId,
      leadId: leadRecord.id,
      sourcePage: input.sourcePage || "/",
    });
    return res.status(500).json({
      success: false,
      requestId,
      error: "Failed to save lead to Google Sheets",
      details: message,
    });
  }
});

/**
 * GET /api/leads
 * Lists the most recent 50 leads from Google Sheets.
 */
leadsRouter.get("/", async (_req, res) => {
  const requestId = String(res.locals.requestId ?? "unknown");

  try {
    const leads = await listLeadsFromSheet(50);
    return res.json({ success: true, requestId, count: leads.length, leads });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logger.error("Failed to fetch leads from Google Sheets", err, {
      requestId,
    });
    return res.status(500).json({
      success: false,
      requestId,
      error: "Failed to fetch leads from Google Sheets",
      details: message,
    });
  }
});

export default leadsRouter;
