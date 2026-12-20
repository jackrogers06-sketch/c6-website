import { claims } from "@/content/copy";

/**
 * Renders copy containing {claimKey} tokens. Unconfirmed values (null in
 * `claims`) show as a highlighted "[X]" placeholder so they can't slip into
 * launch unnoticed. A text that is only an unconfirmed token renders the
 * placeholder label instead.
 */
export function Claim({ text, label }: { text: string; label?: string }) {
  const parts = text.split(/(\{\w+\})/);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\{(\w+)\}$/);
        if (!m) return part;
        const value = claims[m[1] as keyof typeof claims];
        if (value) return value;
        return (
          <mark key={i} data-placeholder={m[1]} className="rounded bg-lime/20 px-1 text-inherit ring-1 ring-lime/60">
            [{parts.length === 3 && !parts[0] && !parts[2] && label ? label : "X"}]
          </mark>
        );
      })}
    </>
  );
}

/** True when every {token} in the text has a confirmed value. */
export function isConfirmed(text: string) {
  return [...text.matchAll(/\{(\w+)\}/g)].every((m) => !!claims[m[1] as keyof typeof claims]);
}
