const inquiryTypes = [
  "General Question",
  "Preschool / Bulk Orders",
  "Bookstore / Wholesale",
  "Media & Collaborations",
] as const;

type InquiryType = (typeof inquiryTypes)[number];

type FieldErrors = Partial<Record<"name" | "email" | "inquiryType" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status: number) {
  return Response.json(body, { status });
}

function readEnv(...keys: string[]) {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) {
      return value;
    }
  }
  return "";
}

function isInquiryType(value: string): value is InquiryType {
  return inquiryTypes.includes(value as InquiryType);
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return json(
      {
        ok: false,
        error: "Please send a valid inquiry.",
        fieldErrors: {},
      },
      400,
    );
  }

  if (!payload || typeof payload !== "object") {
    return json(
      {
        ok: false,
        error: "Please send a valid inquiry.",
        fieldErrors: {},
      },
      400,
    );
  }

  const body = payload as Record<string, unknown>;
  const company = typeof body.company === "string" ? body.company.trim() : "";

  if (company) {
    return json({ ok: true }, 200);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const inquiryType = typeof body.inquiryType === "string" ? body.inquiryType.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const fieldErrors: FieldErrors = {};

  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "Please enter a name between 2 and 120 characters.";
  }
  if (!emailPattern.test(email) || email.length > 254) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!isInquiryType(inquiryType)) {
    fieldErrors.inquiryType = "Please choose a valid inquiry type.";
  }
  if (message.length < 12 || message.length > 3000) {
    fieldErrors.message = "Please enter a message between 12 and 3000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return json(
      {
        ok: false,
        error: "Please correct the highlighted fields.",
        fieldErrors,
      },
      400,
    );
  }

  const supabaseUrl = readEnv(
    "SUPABASE_URL",
    "NEXT_PUBLIC_SUPABASE_URL",
  ).replace(/\/$/, "");
  const supabaseKey = readEnv(
    "SUPABASE_PUBLISHABLE_KEY",
    "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    "SUPABASE_ANON_KEY",
  );

  if (!supabaseUrl || !supabaseKey) {
    return json(
      {
        ok: false,
        error: "Inquiry service is temporarily unavailable. Please try again shortly.",
      },
      503,
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    apikey: supabaseKey,
    Prefer: "return=minimal",
  };

  if (supabaseKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${supabaseKey}`;
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/contact_inquiries`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name,
        email,
        inquiry_type: inquiryType,
        message,
        source: "website",
      }),
    });

    if (response.ok) {
      return json({ ok: true }, 201);
    }

    console.error("Inquiry insert failed", {
      status: response.status,
      code: response.headers.get("x-error-code") ?? undefined,
    });
  } catch {
    console.error("Inquiry insert failed", { status: "network" });
  }

  return json(
    {
      ok: false,
      error: "We couldn't save your inquiry right now. Please try again in a moment.",
    },
    502,
  );
}
