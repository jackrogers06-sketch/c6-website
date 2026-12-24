/** The h1 block at the top of a sub-page. */
export function PageIntro({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" />
      <div className="container-c6 relative pb-10 pt-16 lg:pb-16 lg:pt-28">
        <p className="eyebrow text-lime">{eyebrow}</p>
        <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-chalk/75">{body}</p>
      </div>
    </section>
  );
}
