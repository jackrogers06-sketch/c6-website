import type { Pipeline } from "./config";

const LABELS: Record<string, string> = {
  name: "Name", email: "Email", company: "Company", teamLocation: "Team based in", roles: "Roles",
  hires: "How many", timeline: "Start", details: "Anything else", location: "Based in",
  experience: "Years of experience", tools: "Tools", profileUrl: "CV or LinkedIn", featureConsent: "Happy to be featured",
  organisation: "Organisation", audience: "Audience",
};
const SKIP = new Set(["kind", "privacyAck"]);

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const show = (v: unknown): string =>
  Array.isArray(v) ? v.join(", ") : v && typeof v === "object" ? Object.entries(v).map(([k, x]) => `${k}=${x}`).join(", ") : String(v ?? "");

/** Plain, readable email of one submission. All values are escaped. */
export function renderSubmissionEmail(pipeline: Pipeline, payload: Record<string, unknown>, submittedAt: string) {
  const who = show(payload.name).slice(0, 80);
  const subject = pipeline === "employer"
    ? `New hiring enquiry: ${show(payload.company).slice(0, 80) || who}`
    : `New talent application: ${who}`;
  const rows = Object.entries(payload)
    .filter(([k, v]) => !SKIP.has(k) && show(v) !== "")
    .map(([k, v]) => [LABELS[k] ?? (k === "utm" ? "Campaign" : k), show(v)] as const);
  rows.push(["Received", submittedAt]);
  const text = `${subject}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to answer them directly.`;
  const html = `<div style="font-family:system-ui,sans-serif;font-size:15px;color:#15191E"><h2 style="margin:0 0 16px">${esc(subject)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#667;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table><p style="color:#667">Reply to this email to answer them directly.</p></div>`;
  return { subject, text, html };
}
