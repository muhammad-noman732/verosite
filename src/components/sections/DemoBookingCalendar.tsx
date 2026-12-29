"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Globe,
  Loader2,
  Video,
} from "lucide-react";
import { CONTACT_FORM_OPTIONS } from "@/constants/contact";
import { BrandMark } from "@/components/ui/BrandMark";

const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const AGENDA = [
  "Daily Field Logs & 5 PM AI Brief",
  "Live Trade Coordination Boards",
  "14-day site rollout & pricing",
];

function formatDateISO(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDateLabel(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function parseSlotHours(slot: string): { h: number; m: number } {
  const [time, period] = slot.split(" ");
  const [rawH, rawM] = time.split(":").map(Number);
  let h = rawH;
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return { h, m: rawM };
}

function buildGoogleCalendarUrl(date: Date, slot: string, name: string) {
  const { h, m } = parseSlotHours(slot);
  const start = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    h,
    m
  );
  const end = new Date(start.getTime() + 25 * 60 * 1000);
  const fmt = (dt: Date) =>
    dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `VeroSite Live Product Demo - ${name}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details:
      "20-minute live walkthrough of VeroSite daily field logs, trade coordination boards, and AI executive briefs.",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadICS(date: Date, slot: string, name: string, email: string) {
  const { h, m } = parseSlotHours(slot);
  const start = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    h,
    m
  );
  const end = new Date(start.getTime() + 25 * 60 * 1000);
  const fmt = (dt: Date) =>
    dt.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//VeroSite//Demo Booking//EN",
    "BEGIN:VEVENT",
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:VeroSite Live Demo - ${name}`,
    `DESCRIPTION:20-minute walkthrough of VeroSite Construction Operations Dashboard for ${email}.`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "verosite-demo.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function DemoBookingCalendar() {
  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const initialDate = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    while (d.getDay() === 0 || d.getDay() === 6) {
      d.setDate(d.getDate() + 1);
    }
    return d;
  }, [today]);

  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState<Date>(initialDate);
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[1]);
  const [timezone, setTimezone] = useState("Local Time");
  const [step, setStep] = useState<"schedule" | "details" | "confirmed">(
    "schedule"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [sites, setSites] = useState<string>(CONTACT_FORM_OPTIONS.siteCounts[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) setTimezone(tz);
    } catch {
      // fallback
    }
  }, []);

  const calendarDays = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDayIdx; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewMonth]);

  const monthTitle = viewMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  function isDisabled(d: Date) {
    return d < today || d.getDay() === 0 || d.getDay() === 6;
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          sites,
          notes,
          dateISO: formatDateISO(selectedDate),
          dateLabel: formatDateLabel(selectedDate),
          timeSlot: selectedSlot,
          timezone,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        bookingId?: string;
        emailSent?: boolean;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      setBookingRef(data.bookingId || "VS-LIVE");
      setEmailSent(Boolean(data.emailSent));
      setStep("confirmed");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (step === "confirmed") {
    return (
      <div className="animate-reveal mx-auto max-w-[600px] overflow-hidden rounded-[24px] border border-black/[0.08] bg-white p-8 text-center shadow-[0_28px_80px_-24px_rgba(15,23,42,0.16)] sm:p-12">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>

        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-700">
          Confirmed · Ref {bookingRef}
        </p>
        <h2 className="mt-2 text-[26px] font-semibold tracking-[-0.025em] text-[#0F1117]">
          Your live demo is booked.
        </h2>
        <p className="mx-auto mt-2 max-w-md text-[14.5px] text-[#525866]">
          {emailSent
            ? `Confirmation email sent to ${email}. Add this walkthrough to your calendar below.`
            : `Reserved for ${name} (${email}). Add this walkthrough directly to your calendar below.`}
        </p>

        <div className="mx-auto mt-7 rounded-2xl border border-black/[0.07] bg-[#F8FAFF] p-5 text-left text-[14px]">
          <div className="flex items-center justify-between py-1.5">
            <span className="text-[#6B7280]">Date</span>
            <span className="font-semibold text-[#0F1117]">
              {formatDateLabel(selectedDate)}
            </span>
          </div>
          <div className="flex items-center justify-between py-1.5">
            <span className="text-[#6B7280]">Time</span>
            <span className="font-mono font-semibold text-[#1664FF]">
              {selectedSlot} ({timezone})
            </span>
          </div>
          <div className="flex items-center justify-between py-1.5">
            <span className="text-[#6B7280]">Location</span>
            <span className="font-medium text-[#0F1117]">Google Meet</span>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildGoogleCalendarUrl(selectedDate, selectedSlot, name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !px-5 !py-3 !text-[13.5px]"
          >
            Add to Google Calendar
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => downloadICS(selectedDate, selectedSlot, name, email)}
            className="btn-secondary-light !px-5 !py-3 !text-[13.5px]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download .ics Invite
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_30px_90px_-24px_rgba(15,23,42,0.16)]">
      <div
        className={`grid divide-y divide-black/[0.07] lg:divide-x lg:divide-y-0 ${
          step === "schedule"
            ? "lg:grid-cols-[320px_1fr_270px]"
            : "lg:grid-cols-[320px_1fr]"
        }`}
      >
        {/* ================================================================
            COL 1: PERSISTENT MEETING SUMMARY SIDEBAR (CAL.COM STYLE)
           ================================================================ */}
        <aside className="flex flex-col justify-between bg-[#FAFBFD] p-8 sm:p-9">
          <div>
            <div className="flex items-center gap-3">
              <BrandMark className="h-8 w-8 rounded-lg" />
              <span className="text-[14.5px] font-medium text-[#525866]">
                VeroSite Engineering
              </span>
            </div>

            <h2 className="mt-5 text-[24px] leading-snug font-semibold tracking-[-0.025em] text-[#0F1117]">
              Live Product Walkthrough
            </h2>

            <p className="mt-2.5 text-[15px] leading-relaxed text-[#525866]">
              A tailored walkthrough of VeroSite configured around your active
              jobsites and trades.
            </p>

            {/* Meeting Metadata */}
            <div className="mt-6 space-y-3 border-t border-black/[0.07] pt-6 text-[14.5px] text-[#374151]">
              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
                <span>20 minutes</span>
              </div>
              <div className="flex items-center gap-3">
                <Video className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
                <span>Google Meet video call</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-[#1664FF]" aria-hidden="true" />
                <span className="truncate">{timezone}</span>
              </div>
            </div>

            {/* Locked Date/Time Pill when in Step 2 */}
            {step === "details" ? (
              <div className="mt-6 rounded-xl border border-[#1664FF]/20 bg-[#EEF4FF] p-4 text-[13.5px]">
                <div className="flex items-center gap-2 font-semibold text-[#1664FF]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Selected Slot</span>
                </div>
                <p className="mt-1.5 font-medium text-[#0F1117]">
                  {formatDateLabel(selectedDate)}
                </p>
                <p className="font-mono text-[#1353D6]">{selectedSlot}</p>
              </div>
            ) : null}
          </div>

          <ul className="mt-8 space-y-2.5 border-t border-black/[0.07] pt-6 text-[14px] text-[#4B5563]">
            {AGENDA.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1664FF]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* ================================================================
            COL 2 + COL 3 (STEP 1): SPACIOUS MONTH CALENDAR + TIME SLOTS
           ================================================================ */}
        {step === "schedule" ? (
          <>
            {/* Center Spacious Calendar */}
            <div className="p-8 sm:p-9">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-[18px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                  {monthTitle}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() =>
                      setViewMonth(
                        new Date(
                          viewMonth.getFullYear(),
                          viewMonth.getMonth() - 1,
                          1
                        )
                      )
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/[0.08] text-[#525866] transition-colors hover:bg-[#F3F4F6] hover:text-[#0F1117]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() =>
                      setViewMonth(
                        new Date(
                          viewMonth.getFullYear(),
                          viewMonth.getMonth() + 1,
                          1
                        )
                      )
                    }
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-black/[0.08] text-[#525866] transition-colors hover:bg-[#F3F4F6] hover:text-[#0F1117]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mb-3 grid grid-cols-7 text-center text-[13px] font-medium text-[#6B7280]">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="py-1">
                    {w}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, idx) => {
                  if (!day) return <span key={`e-${idx}`} />;
                  const disabled = isDisabled(day);
                  const isSelected =
                    formatDateISO(day) === formatDateISO(selectedDate);

                  return (
                    <button
                      key={formatDateISO(day)}
                      type="button"
                      disabled={disabled}
                      onClick={() => setSelectedDate(day)}
                      className="flex h-12 w-full items-center justify-center rounded-xl text-[15px] font-medium transition-all"
                      style={{
                        cursor: disabled ? "not-allowed" : "pointer",
                        backgroundColor: isSelected
                          ? "#1664FF"
                          : disabled
                            ? "transparent"
                            : "#F6F8FC",
                        color: isSelected
                          ? "#FFFFFF"
                          : disabled
                            ? "#D1D5DB"
                            : "#0F1117",
                        boxShadow: isSelected
                          ? "0 8px 20px -6px rgba(22, 100, 255, 0.55)"
                          : "none",
                      }}
                    >
                      {day.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Clean Time Slot Column */}
            <div className="flex flex-col justify-between p-8 sm:p-9">
              <div>
                <p className="text-[16px] font-semibold text-[#0F1117]">
                  {selectedDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                <p className="mt-1 text-[13.5px] text-[#6B7280]">
                  Choose a 20-min slot
                </p>

                <div className="mt-5 space-y-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const active = slot === selectedSlot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className="w-full cursor-pointer rounded-xl border px-4 py-3 text-center font-mono text-[14px] font-medium transition-all"
                        style={{
                          backgroundColor: active ? "#1664FF" : "#FFFFFF",
                          borderColor: active
                            ? "#1664FF"
                            : "rgba(15, 17, 23, 0.1)",
                          color: active ? "#FFFFFF" : "#0F1117",
                          boxShadow: active
                            ? "0 8px 20px -6px rgba(22, 100, 255, 0.45)"
                            : "none",
                        }}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep("details")}
                className="btn-primary mt-7 w-full !py-3.5 !text-[15px]"
              >
                Continue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          /* ================================================================
             STEP 2: CLEAN DETAILS FORM (SPANS FULL RIGHT AREA)
             ================================================================ */
          <form
            onSubmit={handleConfirm}
            className="animate-reveal space-y-5 p-7 sm:p-9"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#0F1117]">
                Enter your details
              </h3>
              <button
                type="button"
                onClick={() => setStep("schedule")}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#1664FF] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to calendar
              </button>
            </div>

            {error ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-[13px] text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12.5px] font-medium text-[#374151]">
                  Full Name *
                </span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[14px] text-[#0F1117] outline-none transition-colors focus:border-[#1664FF]"
                />
              </label>

              <label className="block">
                <span className="text-[12.5px] font-medium text-[#374151]">
                  Work Email *
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@builderfirm.com"
                  className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[14px] text-[#0F1117] outline-none transition-colors focus:border-[#1664FF]"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-[12.5px] font-medium text-[#374151]">
                  Company / Firm
                </span>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Hargrove Builders"
                  className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[14px] text-[#0F1117] outline-none transition-colors focus:border-[#1664FF]"
                />
              </label>

              <label className="block">
                <span className="text-[12.5px] font-medium text-[#374151]">
                  Active Jobsites
                </span>
                <select
                  value={sites}
                  onChange={(e) => setSites(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[14px] text-[#0F1117] outline-none transition-colors focus:border-[#1664FF]"
                >
                  {CONTACT_FORM_OPTIONS.siteCounts.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-[12.5px] font-medium text-[#374151]">
                What would you like to focus on? (Optional)
              </span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Daily field logs, trade boards, crane scheduling, or ERP exports..."
                className="mt-1.5 w-full resize-none rounded-xl border border-black/12 bg-white px-4 py-3 text-[14px] text-[#0F1117] outline-none transition-colors focus:border-[#1664FF]"
              />
            </label>

            <div className="pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full sm:w-auto disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    Confirming slot...
                  </>
                ) : (
                  <>
                    Confirm Live Demo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
