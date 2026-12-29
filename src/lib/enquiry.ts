import { coachingOptions } from "@/content/services";

export type Enquiry = {
  name: string; email: string; phone: string; goal: string;
  coaching: string; experience: string; extra: string; consent: boolean;
};
export type Errors = Partial<Record<keyof Enquiry, string>>;

export const experienceOptions = ["New to training", "Some experience", "Training regularly", "Training for or competing in events"];
const LIMIT = { name: 100, email: 200, phone: 30, goal: 2000, extra: 2000 } as const;

/** Shared by the form and the API route, so both apply the same rules. */
export function validate(e: Enquiry): Errors {
  const x: Errors = {};
  if (e.name.trim().length < 2) x.name = "Enter your full name.";
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(e.email.trim())) x.email = "Enter an email address, like name@example.com.";
  const digits = e.phone.replace(/\D/g, "").length;
  if (!/^[\d\s()+.-]+$/.test(e.phone.trim()) || digits < 10 || digits > 15) x.phone = "Enter a phone number with at least 10 digits.";
  if (e.goal.trim().length < 3) x.goal = "Tell Calum what you’d like to achieve.";
  if (!coachingOptions.some((o) => o.id === e.coaching)) x.coaching = "Choose an option. “Not sure yet” is fine.";
  if (!experienceOptions.includes(e.experience)) x.experience = "Choose the closest match.";
  if (!e.consent) x.consent = "Tick the box so Calum can reply to you.";
  for (const k of Object.keys(LIMIT) as (keyof typeof LIMIT)[])
    if (e[k].length > LIMIT[k]) x[k] = `Keep this under ${LIMIT[k]} characters.`;
  return x;
}

export function toMessage(e: Enquiry) {
  const coaching = coachingOptions.find((o) => o.id === e.coaching)?.name ?? "";
  return [
    `Hi Calum, I’m ${e.name.trim()} and I’d like to book a free consultation.`, "",
    `Goal: ${e.goal.trim()}`, `Coaching: ${coaching}`, `Experience: ${e.experience}`,
    ...(e.extra.trim() ? [`Also: ${e.extra.trim()}`] : []), "",
    `Email: ${e.email.trim()}`, `Phone: ${e.phone.trim()}`,
  ].join("\n");
}
