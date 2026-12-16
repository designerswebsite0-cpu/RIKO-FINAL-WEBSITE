import { NextRequest } from "next/server";
import { publicJson } from "@/lib/http";
import { getReservationPhone } from "@/lib/repository";
import { DEFAULT_RESERVATION_PHONE } from "@/types/domain";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    return publicJson(request, { success: true, reservationPhone: await getReservationPhone() });
  } catch {
    return publicJson(request, { success: true, reservationPhone: DEFAULT_RESERVATION_PHONE });
  }
}
