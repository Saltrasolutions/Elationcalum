"use client";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { site, whatsapp } from "@/content/site";
import { coachingOptions } from "@/content/services";
import { experienceOptions, toMessage, validate, type Enquiry, type Errors } from "@/lib/enquiry";
import { WhatsAppIcon } from "./WhatsAppIcon";

type State = "idle" | "sending" | "sent" | "handoff" | "failed";

/** With email delivery set up this posts to /api/enquiry. Without it, the visitor's answers become
 *  a ready-written WhatsApp message or email, and the page never claims they were delivered. */
export function EnquiryForm({ delivers }: { delivers: boolean }) {
  const asked = useSearchParams().get("coaching") ?? "";
  const [v, setV] = useState<Enquiry>({ name: "", email: "", phone: "", goal: "", experience: "", extra: "", consent: false,
    coaching: coachingOptions.some((o) => o.id === asked) ? asked : "" });
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>("idle");
  const trap = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Enquiry>(k: K, val: Enquiry[K]) => {
    setV((o) => ({ ...o, [k]: val }));
    if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined }));
  };
  const finish = (s: State) => { setState(s); requestAnimationFrame(() => panel.current?.focus()); };
  const showErrors = (x: Errors) => {
    setErrors(x);
    setState("idle");
    const first = (["name", "email", "phone", "goal", "coaching", "experience", "extra", "consent"] as const).find((k) => x[k]);
    if (first) form.current?.querySelector<HTMLElement>(`#f-${first}`)?.focus();
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (state === "sending") return;
    const x = validate(v);
    if (Object.keys(x).length) return showErrors(x);
    if (!delivers) return finish("handoff");
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, website: trap.current?.value ?? "" }) });
      if (r.status === 422) return showErrors((await r.json()).errors ?? {});
      finish(r.ok ? "sent" : "failed");
    } catch { finish("failed"); }
  }

  if (state === "sent" || state === "handoff" || state === "failed") {
    const message = toMessage(v);
    const copy = {
      sent: ["Enquiry sent.", `Thanks, ${v.name.trim().split(/\s+/)[0]}. Calum has your details and will reply by phone or email.`],
      handoff: ["One tap to go.", "Your message is written. Choose how to send it to Calum. It won’t reach him until you press send."],
      failed: ["That didn’t send.", "Something went wrong and Calum hasn’t received your enquiry. Your answers are safe: send them by WhatsApp or email instead."],
    }[state];
    return (
      <div ref={panel} tabIndex={-1} role={state === "failed" ? "alert" : "status"} className="mt-8 border-t border-blue pt-8 outline-none">
        <p className="title t-lg text-blue">{copy[0]}</p>
        <p className="lead mt-5 max-w-[46ch]">{copy[1]}</p>
        {state !== "sent" && (
          <>
            <p className="mt-8 whitespace-pre-wrap break-words bg-paper p-6 text-base">{message}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a className="btn btn-blue" href={whatsapp(message)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Send on WhatsApp</a>
              <a className="btn btn-line" href={`mailto:${site.email}?subject=${encodeURIComponent("Free consultation enquiry")}&body=${encodeURIComponent(message.replace(/\n/g, "\r\n"))}`}>Send by email</a>
            </div>
            <button type="button" className="link mt-4" onClick={() => { setState("idle"); requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("#f-name")?.focus()); }}>Edit my answers</button>
          </>
        )}
      </div>
    );
  }

  const props = (k: keyof Enquiry) => ({ id: `f-${k}`, name: k, "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });
  const err = (k: keyof Enquiry) => errors[k] && <p id={`e-${k}`} className="mt-2 text-[15px] font-semibold text-[#b3161b]">{errors[k]}</p>;
  const label = (k: keyof Enquiry, t: string) => <label htmlFor={`f-${k}`} className="block text-[15px] font-medium text-mute">{t}</label>;
  const pick = (k: "coaching" | "experience", opts: { id: string; name: string }[]) => (
    <select {...props(k)} required value={v[k]} onChange={(e) => set(k, e.target.value)} className="field">
      <option value="" disabled>Choose one</option>
      {opts.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  );
  return (
    <form ref={form} onSubmit={submit} noValidate className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
      <div className="sm:col-span-2">{label("name", "Full name")}<input {...props("name")} required autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} className="field" />{err("name")}</div>
      <div>{label("email", "Email address")}<input {...props("email")} required type="email" autoComplete="email" value={v.email} onChange={(e) => set("email", e.target.value)} className="field" />{err("email")}</div>
      <div>{label("phone", "Phone number")}<input {...props("phone")} required type="tel" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} className="field" />{err("phone")}</div>
      <div className="sm:col-span-2">{label("goal", "What are you looking to achieve?")}<textarea {...props("goal")} required rows={3} value={v.goal} onChange={(e) => set("goal", e.target.value)} className="field" />{err("goal")}</div>
      <div>{label("coaching", "Which coaching option interests you?")}{pick("coaching", coachingOptions)}{err("coaching")}</div>
      <div className="flex flex-col justify-end"><div>{label("experience", "Previous training experience")}{pick("experience", experienceOptions.map((x) => ({ id: x, name: x })))}{err("experience")}</div></div>
      <div className="sm:col-span-2">{label("extra", "Additional information (optional)")}<textarea {...props("extra")} rows={2} value={v.extra} onChange={(e) => set("extra", e.target.value)} className="field" />{err("extra")}</div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input ref={trap} name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3.5"><input {...props("consent")} type="checkbox" required checked={v.consent} onChange={(e) => set("consent", e.target.checked)} className="mt-0.5 size-6 shrink-0 accent-blue" />
          <span>I agree to Calum using these details to reply to my enquiry.</span></label>{err("consent")}
      </div>
      <button type="submit" disabled={state === "sending"} className="btn btn-blue disabled:opacity-60 sm:col-span-2">
        {delivers ? (state === "sending" ? "Sending…" : "Send my enquiry") : "Write my message"}<ArrowRight size={20} aria-hidden />
      </button>
    </form>
  );
}
