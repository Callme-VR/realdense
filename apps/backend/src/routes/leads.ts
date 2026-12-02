import { Router } from "express";
import { z } from "zod";
import { prisma } from "../db/dbconfig";
import { appendLeadToSheet, type LeadSheetPayload } from "../services/googleSheets";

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
 * 2. Attempts to store lead in Neon PostgreSQL via Prisma
 * 3. Appends the lead row to Google Sheets (even if DB is temporarily unreachable)
 */
leadsRouter.post("/", async (req, res) => {
  const parsed = createLeadSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      details: parsed.error.flatten().fieldErrors,
    });
  }

  const input = parsed.data;
  const formattedSourcePage = input.message
    ? `${input.sourcePage || "/"} | Msg: ${input.message}`
    : input.sourcePage || null;

  let dbSaved = false;
  let dbError: string | undefined;
  let leadRecord: LeadSheetPayload = {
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
    leadRecord = await prisma.lead.create({
      data: {
        fullName: input.fullName,
        countryCode: input.countryCode,
        phone: input.phone,
        email: input.email || null,
        city: input.city || null,
        preferredDate: input.preferredDate || null,
        sourcePage: formattedSourcePage,
      },
    });
    dbSaved = true;
  } catch (err) {
    dbError = err instanceof Error ? err.message : String(err);
    console.error("⚠️ Neon DB save failed, falling back to Google Sheets:", dbError);
  }

  let sheetSynced = false;
  let sheetReason: string | undefined;

  try {
    const sheetResult = await appendLeadToSheet(leadRecord);
    sheetSynced = sheetResult.synced;
    sheetReason = sheetResult.reason;

    if (dbSaved) {
      await prisma.lead.update({
        where: { id: leadRecord.id },
        data: sheetSynced
          ? { sheetSynced: true, sheetError: null }
          : { sheetError: sheetReason ?? null },
      });
    }
  } catch (sheetErr) {
    const message =
      sheetErr instanceof Error ? sheetErr.message : String(sheetErr);
    console.error("⚠️ Google Sheets sync failed:", message);
    sheetReason = message;

    if (dbSaved) {
      await prisma.lead.update({
        where: { id: leadRecord.id },
        data: { sheetSynced: false, sheetError: message },
      });
    }
  }

  if (!dbSaved && !sheetSynced) {
    return res.status(500).json({
      success: false,
      error: "Failed to save lead to both database and Google Sheets",
      ...(dbError ? { dbNote: dbError } : {}),
      ...(sheetReason ? { sheetNote: sheetReason } : {}),
    });
  }

  return res.status(201).json({
    success: true,
    lead: { ...leadRecord, sheetSynced },
    dbSaved,
    sheetSynced,
    ...(dbError ? { dbNote: dbError } : {}),
    ...(sheetReason ? { sheetNote: sheetReason } : {}),
  });
});

/**
 * GET /api/leads
 * Lists the most recent 50 leads from Neon PostgreSQL.
 */
leadsRouter.get("/", async (_req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return res.json({ success: true, count: leads.length, leads });
  } catch (err) {
    console.error("❌ Failed to fetch leads:", err);
    return res.status(500).json({
      success: false,
      error: "Failed to fetch leads",
    });
  }
});

export default leadsRouter;
