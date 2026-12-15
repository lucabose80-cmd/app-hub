import { NextResponse, type NextRequest } from "next/server";
import { getAppById } from "@/config/apps";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const app = getAppById(id);

  const destination = new URL("/", request.nextUrl);
  if (!app) {
    return NextResponse.redirect(destination, 307);
  }

  destination.searchParams.set("app", app.id);
  destination.searchParams.set("update", "1");

  const current = request.nextUrl.searchParams.get("current")?.trim();
  if (current) {
    destination.searchParams.set("current", current);
  }

  const currentCode = request.nextUrl.searchParams.get("currentCode")?.trim();
  if (currentCode) {
    destination.searchParams.set("currentCode", currentCode);
  }

  const from = request.nextUrl.searchParams.get("from")?.trim();
  if (from) {
    destination.searchParams.set("from", from);
  }

  return NextResponse.redirect(destination, 307);
}
