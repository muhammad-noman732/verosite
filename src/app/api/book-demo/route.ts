import { NextResponse } from "next/server";

interface BookingPayload {
  name: string;
  email: string;
  company?: string;
  sites?: string;
  notes?: string;
  dateISO: string;
  dateLabel: string;
  timeSlot: string;
  timezone: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const dateLabel = body.dateLabel?.trim();
    const timeSlot = body.timeSlot?.trim();

    if (!name || !email || !dateLabel || !timeSlot) {
      return NextResponse.json(
        { error: "Please fill in your name, email, date, and time slot." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.DEMO_NOTIFY_EMAIL || "hello@verosite.io";
    let emailSent = false;

    // Production Email Dispatch via Resend when RESEND_API_KEY is configured
    if (resendKey) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "VeroSite Demos <onboarding@resend.dev>",
          to: [email, notifyTo],
          subject: `VeroSite Live Demo Confirmed - ${dateLabel} at ${timeSlot}`,
          html: `
            <div style="font-family: Inter, system-ui, sans-serif; max-width: 560px; margin: 0 auto; color: #0F1117;">
              <h2 style="margin-bottom: 8px;">Your VeroSite Live Demo is Confirmed</h2>
              <p style="color: #525866;">Hi ${name}, we look forward to walking you through VeroSite.</p>
              <div style="background: #F6F8FC; border: 1px solid #E5E7EB; border-radius: 12px; padding: 16px; margin: 20px 0;">
                <p style="margin: 0 0 6px;"><strong>Date:</strong> ${dateLabel}</p>
                <p style="margin: 0 0 6px;"><strong>Time:</strong> ${timeSlot} (${body.timezone})</p>
                <p style="margin: 0 0 6px;"><strong>Company:</strong> ${body.company || "-"}</p>
                <p style="margin: 0;"><strong>Active Sites:</strong> ${body.sites || "-"}</p>
              </div>
              <p style="color: #525866; font-size: 13px;">A Google Meet link will follow prior to our call. Reply to this email anytime to reschedule.</p>
            </div>
          `,
        }),
      });
      emailSent = emailRes.ok;
    }

    return NextResponse.json({
      ok: true,
      emailSent,
      bookingId: `VS-${Date.now().toString(36).toUpperCase()}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process booking right now. Please try again." },
      { status: 500 }
    );
  }
}
