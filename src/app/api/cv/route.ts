import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { CV_PATH } from "@/data/portfolio";
import { getPortfolioData } from "@/lib/portfolio-data";

function sanitizeFilename(name: string) {
  return name
    .trim()
    .replace(/[^\w.\-()+ ]+/g, "_")
    .replace(/\s+/g, "_")
    .replace(/_+/g, "_");
}

function filenameFromCvUrl(cvUrl: string, fallbackName: string) {
  try {
    if (cvUrl.startsWith("/")) {
      const raw = decodeURIComponent(cvUrl.split("/").pop() || "");
      if (raw.toLowerCase().endsWith(".pdf") && raw.length > 4) {
        return sanitizeFilename(raw);
      }
    }

    const pathname = new URL(cvUrl).pathname;
    const raw = decodeURIComponent(pathname.split("/").pop() || "");
    if (raw.toLowerCase().endsWith(".pdf") && raw.length > 4) {
      return sanitizeFilename(raw);
    }
  } catch {
    // ignore invalid URLs and use fallback
  }

  const base = sanitizeFilename(fallbackName || "CV") || "CV";
  return base.toLowerCase().endsWith(".pdf") ? base : `${base}.pdf`;
}

export async function GET() {
  const data = await getPortfolioData();
  const cvUrl = data.profile.cvUrl?.trim() || CV_PATH;

  if (!cvUrl) {
    return NextResponse.json({ error: "CV not available" }, { status: 404 });
  }

  const filename = filenameFromCvUrl(
    cvUrl,
    data.profile.fullName || data.profile.name || "CV",
  );

  try {
    if (cvUrl.startsWith("/")) {
      const relativePath = cvUrl.replace(/^\/+/, "");
      const filePath = path.join(process.cwd(), "public", relativePath);
      const publicRoot = path.join(process.cwd(), "public");
      if (!filePath.startsWith(publicRoot)) {
        return NextResponse.json({ error: "Invalid CV path" }, { status: 400 });
      }

      const bytes = await readFile(filePath);
      return new NextResponse(bytes, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${filename}"`,
          "Cache-Control": "no-store, no-cache, must-revalidate",
          Pragma: "no-cache",
        },
      });
    }

    const response = await fetch(cvUrl, { cache: "no-store" });
    if (!response.ok) {
      return NextResponse.json({ error: "Failed to fetch CV" }, { status: 502 });
    }

    const bytes = await response.arrayBuffer();
    const contentType = response.headers.get("content-type") || "application/pdf";

    return new NextResponse(bytes, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store, no-cache, must-revalidate",
        Pragma: "no-cache",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to download CV" }, { status: 500 });
  }
}
