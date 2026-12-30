import { NextResponse, type NextRequest } from "next/server";
import { getAppById } from "@/config/apps";
import { getAppPagePath } from "@/lib/app-page";
import { sanitizeCurrentVersion, sanitizeVersionCode } from "@/lib/version";

const SAFE_FROM_RE = /^[a-z0-9_-]{1,32}$/i;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const app = getAppById(id);

  if (!app) {
    return NextResponse.redirect(new URL("/", request.nextUrl), 307);
  }

  const destination = new URL(getAppPagePath(app.id), request.nextUrl);
  destination.searchParams.set("update", "1");

  const current = sanitizeCurrentVersion(
    request.nextUrl.searchParams.get("current"),
  );
  if (current) {
    destination.searchParams.set("current", current);
  }

  const currentCode = sanitizeVersionCode(
    request.nextUrl.searchParams.get("currentCode"),
  );
  if (currentCode !== null) {
    destination.searchParams.set("currentCode", String(currentCode));
  }

  const from = request.nextUrl.searchParams.get("from")?.trim();
  if (from && SAFE_FROM_RE.test(from)) {
    destination.searchParams.set("from", from);
  }

  return NextResponse.redirect(destination, 307);
}
