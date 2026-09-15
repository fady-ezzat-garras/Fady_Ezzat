import { NextRequest, NextResponse } from "next/server";
import { seedPortfolioData } from "@/lib/portfolio-data";
import {
  getSupabaseConfigStatus,
  isSupabaseConfigured,
} from "@/lib/supabase/admin";

async function runSeed(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error: "Supabase not configured on Vercel",
        missing: getSupabaseConfigStatus(),
        hint: "Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in Vercel → Settings → Environments → Environment Variables, then Redeploy.",
      },
      { status: 500 },
    );
  }

  try {
    const force =
      request.nextUrl.searchParams.get("force") === "1" ||
      request.nextUrl.searchParams.get("force") === "true";
    const result = await seedPortfolioData({ force });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Seed failed" },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
  return runSeed(request);
}

export async function POST(request: NextRequest) {
  return runSeed(request);
}
