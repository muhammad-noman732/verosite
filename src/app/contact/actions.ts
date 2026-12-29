"use server";

import { redirect } from "next/navigation";

export async function submitDemoInquiry(formData: FormData) {
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot) {
    redirect("/contact?submitted=true");
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    redirect("/contact?error=missing");
  }

  // Server-side integration point: connect to CRM, Resend, or webhook here.
  redirect("/contact?submitted=true");
}
