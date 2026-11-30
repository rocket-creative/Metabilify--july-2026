import { readEnv } from "@/lib/env";

export type SheetForm = "discuss" | "assessment";

/**
 * Appends a form submission to the backup Google Sheet through its Apps Script
 * web app (see docs/FORM-BACKUP-SHEET.md). Needs SHEETS_WEBHOOK_URL and
 * SHEETS_WEBHOOK_SECRET. Never throws: a failed backup must not lose the email.
 */
export async function saveToSheet(
  form: SheetForm,
  fields: Record<string, string | undefined>,
): Promise<boolean> {
  const url = readEnv("SHEETS_WEBHOOK_URL");
  const secret = readEnv("SHEETS_WEBHOOK_SECRET");
  if (!url || !secret) {
    console.warn("Sheet backup is not configured.");
    return false;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, form, fields }),
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !json?.ok) {
      console.error("Sheet backup failed:", res.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Sheet backup error:", error);
    return false;
  }
}
