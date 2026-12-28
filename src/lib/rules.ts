import { areas } from "@/components/data";
import { clean, hoursUntil, isDate, isEmail } from "./time";
import type { NewBooking } from "./store";

export const BUSINESS = "Hartwell & Rowe";
export const TIME_ZONE = "America/New_York";
export const CANCEL_HOURS = 2;
const LAWYERS = ["Hartwell", "Rowe"];
const HOWS = ["Video call", "In the office", "Phone"];
export const personName = (id: string) => id;
export const serviceName = (id: string) => areas.find((a) => a.id === id)?.name ?? id;

/** Everything is checked again on the server: the browser is never trusted. */
export function validate(v: Record<string, unknown>): NewBooking | string {
  const service = String(v.service ?? ""), person = String(v.person ?? ""), how = String(v.how ?? "");
  if (!areas.some((a) => a.id === service)) return "Choose a topic first.";
  if (!LAWYERS.includes(person)) return "Choose an attorney first.";
  if (!HOWS.includes(how)) return "Choose how to meet first.";
  const date = String(v.date ?? ""), start = Number(v.start);
  if (!isDate(date)) return "Choose a day first.";
  const weekday = new Date(date).getUTCDay();
  if (weekday === 0 || weekday === 6 || date.endsWith("-12-25") || date.endsWith("-01-01")) return "The office is closed that day.";
  if (!Number.isInteger(start) || start % 30 || start < 540 || start > 990) return "That time is outside office hours.";
  const ahead = hoursUntil(date, start, TIME_ZONE);
  if (ahead < 2 || ahead > 24 * 31) return "Choose a time in the next few weeks.";
  const name = clean(v.name, 80), email = clean(v.email, 120).toLowerCase(), phone = clean(v.phone, 30);
  if (name.length < 2) return "Enter your name first.";
  if (!isEmail(email)) return "Enter a valid email address.";
  if (how === "Phone" && phone.replace(/\D/g, "").length < 7) return "Enter the phone number we should call.";
  if (v.consent !== true) return "Please confirm to continue.";
  return { candidates: [person], service, date, start, minutes: 30, how, name, email, phone, note: clean(v.note, 400) };
}
