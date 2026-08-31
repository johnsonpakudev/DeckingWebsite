export interface ContactLead {
  source: "contact";
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface QuoteLead {
  source: "quote";
  name: string;
  email: string;
  phone: string;
  message: string;
  projectType: string;
  timeframe: string;
}

export type LeadPayload = ContactLead | QuoteLead;

export interface ParseLeadSuccess {
  ok: true;
  data: LeadPayload;
}

export interface ParseLeadFailure {
  ok: false;
  error: string;
}

export type ParseLeadResult = ParseLeadSuccess | ParseLeadFailure;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function parseLeadPayload(input: unknown): ParseLeadResult {
  if (!isRecord(input)) {
    return { ok: false, error: "Invalid payload" };
  }

  const source = input.source;
  if (source !== "contact" && source !== "quote") {
    return { ok: false, error: "Invalid payload" };
  }

  const name = readString(input.name)?.trim();
  const email = readString(input.email)?.trim();
  const message = readString(input.message)?.trim();
  const phone = readString(input.phone)?.trim() ?? "";

  if (!name) {
    return { ok: false, error: "Name is required" };
  }

  if (!email) {
    return { ok: false, error: "Email is required" };
  }

  if (!message) {
    return { ok: false, error: "Message is required" };
  }

  if (source === "contact") {
    return {
      ok: true,
      data: { source, name, email, phone, message },
    };
  }

  const projectType = readString(input.projectType)?.trim() ?? "";
  const timeframe = readString(input.timeframe)?.trim() ?? "";

  return {
    ok: true,
    data: { source, name, email, phone, message, projectType, timeframe },
  };
}
