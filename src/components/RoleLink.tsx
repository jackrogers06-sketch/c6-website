"use client";

import { track } from "@/lib/analytics";

export const ROLE_EVENT = "c6:role";

/**
 * A role row that jumps to the form and pre-fills the role field.
 * `field` is the form field to fill: "capability" (employer) or "targetRole" (talent).
 */
export function RoleLink({
  href, role, field, children, className,
}: { href: string; role: string; field: "capability" | "targetRole"; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      data-role={role}
      data-field={field}
      className={className}
      onClick={() => {
        track(field === "capability" ? "employer_cta_click" : "talent_cta_click", { cta_location: "roles_index" });
        window.dispatchEvent(new CustomEvent(ROLE_EVENT, { detail: { role, field } }));
      }}
    >
      {children}
    </a>
  );
}
