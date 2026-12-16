import { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError, jsonSuccess } from "@/lib/http";
import { getReservationPhone, updateReservationPhone } from "@/lib/repository";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  try {
    return jsonSuccess({ reservationPhone: await getReservationPhone() });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Unable to load site settings.", 503);
  }
}

export async function PUT(request: NextRequest) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const body = await request.json().catch(() => null) as { reservationPhone?: unknown } | null;
  const phone = typeof body?.reservationPhone === "string" ? body.reservationPhone.trim() : "";
  const digitCount = phone.replace(/\D/g, "").length;
  if (!phone || phone.length > 32 || !/^\+?[0-9\s().-]+$/.test(phone) || digitCount < 8 || digitCount > 15) {
    return jsonError("Enter a phone number with 8 to 15 digits.");
  }

  try {
    return jsonSuccess({ reservationPhone: await updateReservationPhone(phone) });
  } catch (error) {
    return jsonError(error instanceof Error ? error.message : "Unable to save site settings.", 503);
  }
}
