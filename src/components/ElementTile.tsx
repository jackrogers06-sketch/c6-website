import { hero } from "@/content/copy";
import { C6Mark } from "./C6Mark";

/** Hero logo tile with the carbon line from the page design. */
export function ElementTile() {
  const e = hero.element;
  return (
    <figure className="w-full">
      <div className="[filter:drop-shadow(0_0_60px_rgb(143_249_3/0.45))]">
        <C6Mark title={`C6: carbon, element ${e.number}`} />
      </div>
      <figcaption className="mt-6 flex items-baseline justify-between gap-4 border-t border-chalk/15 pt-4">
        <span className="font-display text-xl font-semibold">{e.name}</span>
        <span className="text-sm text-chalk/65">{e.line}</span>
      </figcaption>
    </figure>
  );
}
