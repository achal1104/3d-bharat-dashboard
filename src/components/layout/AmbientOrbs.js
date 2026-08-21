// Subtle floating gradient orbs for ambient depth behind the content.
// Purely decorative, fixed position, no pointer events, respects
// prefers-reduced-motion via the animation-duration override in globals.css.
export default function AmbientOrbs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 -top-24 h-[26rem] w-[26rem] animate-float-slow rounded-full bg-brand-500/10 blur-3xl dark:bg-brand-500/20" />
      <div
        className="absolute -right-32 top-1/3 h-[22rem] w-[22rem] animate-float-slow rounded-full bg-gold-400/10 blur-3xl dark:bg-gold-400/15"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] animate-float-slow rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-400/10"
        style={{ animationDelay: "5s" }}
      />
    </div>
  );
}
