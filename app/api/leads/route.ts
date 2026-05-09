import { NextRequest, NextResponse } from "next/server";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

type LeadPayload = {
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  quantity?: string;
  message?: string;
  locale?: string;
  source?: string;
};

const leadsPath = path.join(process.cwd(), "data", "leads.json");

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as LeadPayload;

  if (!payload.name || !payload.email || !payload.country || !payload.message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  await mkdir(path.dirname(leadsPath), { recursive: true });

  let existing: unknown[] = [];
  try {
    existing = JSON.parse(await readFile(leadsPath, "utf8")) as unknown[];
  } catch {
    existing = [];
  }

  const lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
    ...payload
  };

  existing.unshift(lead);
  await writeFile(leadsPath, JSON.stringify(existing, null, 2));

  return NextResponse.json({ ok: true, leadId: lead.id });
}
