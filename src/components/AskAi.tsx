/**
 * "Ask an AI about C6" links (idea from Throxy). Opens each assistant with a
 * prompt about the site, which also helps C6 surface in AI search.
 */
const PROMPT = (site: string) => `Summarise what C6 (${site}) offers businesses hiring AI-enabled talent from Sri Lanka: roles, pricing, guarantees and how it compares with hiring locally.`;

export function AskAi({ site }: { site: string }) {
  const q = encodeURIComponent(PROMPT(site));
  const links = [
    { name: "ChatGPT", href: `https://chatgpt.com/?q=${q}` },
    { name: "Claude", href: `https://claude.ai/new?q=${q}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${q}` },
    { name: "Google AI Mode", href: `https://www.google.com/search?udm=50&q=${q}` },
  ];
  return (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <span className="text-sm text-chalk/60">Ask an AI about C6:</span>
      {links.map((l) => (
        <a key={l.name} href={l.href} target="_blank" rel="noopener" className="rounded-full border border-chalk/20 px-4 py-2 font-display text-sm text-chalk/85 transition hover:border-teal hover:text-teal">
          {l.name} ↗
        </a>
      ))}
    </div>
  );
}
