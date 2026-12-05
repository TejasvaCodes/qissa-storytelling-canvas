import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Footer } from "@/components/qissa/sections";

import heroImage from "../../qissaa_rolling_loud_hero_2k.png";
import editorialImage from "../../exact_dark_cinematic_photo_4k.png";
import drop1Front from "../../drop1_front.jpeg";
import drop1Back from "../../drop1_back.jpeg";
import drop2Front from "../../drop2_front.jpeg";
import drop2Back from "../../drop2_back.jpeg";
import drop3Front from "../../drop3_front.jpeg";
import drop3Back from "../../drop3_back.jpeg";
import drop4Front from "../../drop4_front.jpeg";
import drop4Back from "../../drop4_back.jpeg";

const drops = [
  { number: "01", name: "ONE OF 5-7 THINGS TEE", front: drop1Front, back: drop1Back },
  { number: "02", name: "P-POP CULTURE TEE", front: drop2Front, back: drop2Back },
  { number: "03", name: "WELCOME TEE", front: drop3Front, back: drop3Back },
  { number: "04", name: "MAINU TERE NA PYAAR TEE", front: drop4Front, back: drop4Back },
];

function SearchIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10.8" cy="10.8" r="7.1"/><path d="m16 16 5 5"/></svg>;
}
function AccountIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="7.5" r="3.5"/><path d="M4.5 21v-1.7a7.5 7.5 0 0 1 15 0V21z"/></svg>;
}
function BagIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M4 8h16l1 13H3L4 8Z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>;
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "THE AUJLA EDIT — QISSAA" },
      { name: "description", content: "The AUJLA EDIT by QISSAA." },
    ],
  }),
  component: AujlaEditPage,
});

function AujlaEditPage() {
  const [activeDrop, setActiveDrop] = useState<number | null>(null);

  return (
    <div className="aujla-page min-h-screen overflow-x-hidden bg-[#0b0b0b] text-[#eee7df]">
      <header className="fixed inset-x-0 top-0 z-50 bg-[#0b0b0b] text-[#eee7df]">
        <div className="mx-auto flex h-[72px] max-w-[1800px] items-center justify-between px-6 md:px-[4.5rem]">
          <Link to="/" aria-label="QISSAA home" className="font-serif text-[2rem] leading-none tracking-[-0.075em] md:text-[2.25rem]">QISSAA</Link>
          <nav className="hidden items-center gap-8 text-[13px] md:flex lg:gap-11" aria-label="Main navigation">
            <Link to="/collections" className="transition-opacity hover:opacity-60">Shop</Link>
            <Link to="/collections" className="transition-opacity hover:opacity-60">Collections</Link>
            <a href="#the-drop" className="border-b border-[#eee7df] pb-1 transition-opacity hover:opacity-60">Rolling Loud</a>
            <Link to="/journal" className="transition-opacity hover:opacity-60">Journal</Link>
          </nav>
          <div className="flex items-center gap-4 md:gap-7">
            <Link to="/original-qissaa" aria-label="Original QISSAA website" title="Original QISSAA" className="hidden text-[9px] tracking-[0.12em] text-[#c9c0b8] hover:text-white lg:block">ORIGINAL QISSAA</Link>
            <button type="button" aria-label="Search" className="transition-opacity hover:opacity-60"><SearchIcon /></button>
            <Link to="/account" aria-label="Account" className="transition-opacity hover:opacity-60"><AccountIcon /></Link>
            <Link to="/bag" aria-label="Shopping bag" className="transition-opacity hover:opacity-60"><BagIcon /></Link>
          </div>
        </div>
      </header>

      <main className="pt-[72px]">
        <section className="relative flex h-[calc(100svh-72px)] min-h-[calc(100svh-72px)] items-center overflow-hidden">
          <img src={heroImage} alt="AUJLA EDIT campaign visual" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10" />
          <div className="relative z-10 mx-auto w-full max-w-[1800px] px-7 py-24 md:px-[6.5%]">
            <p className="text-[10px] tracking-[0.55em] text-[#eee7df] md:text-xs">NEW CAPSULE</p>
            <h1 className="mt-7 max-w-[620px] font-serif text-[3.4rem] italic leading-[0.91] tracking-[-0.055em] text-[#eee7df] md:text-[5.6rem]">
              The<br />Rolling Loud<br />Collection
            </h1>
            <p className="mt-7 text-[10px] tracking-[0.42em] text-[#eee7df] md:text-xs">EXCLUSIVE FOR AUJLAHOLICS</p>
            <a href="#the-drop" className="mt-9 inline-flex min-w-[250px] items-center justify-between border border-[#eee7df]/80 px-7 py-3 text-[10px] tracking-[0.2em] transition-colors hover:bg-[#eee7df] hover:text-black md:min-w-[267px]">
              SHOP THE COLLECTION <span className="text-lg leading-none">→</span>
            </a>
          </div>
        </section>

        <section id="the-drop" className="scroll-mt-[72px] bg-[#0b0b0b] px-5 pb-12 pt-10 md:px-10 md:pb-16 md:pt-12">
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-9 flex items-center justify-center gap-6 md:mb-12">
              <span className="h-px w-16 bg-[#eee7df]/60" />
              <h2 className="text-[11px] tracking-[0.48em] text-[#eee7df]">THE DROP</h2>
              <span className="h-px w-16 bg-[#eee7df]/60" />
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10">
              {drops.map((drop, index) => (
                <button
                  key={drop.number}
                  type="button"
                  aria-label={activeDrop === index ? `Show front of ${drop.name}` : `Show back of ${drop.name}`}
                  aria-pressed={activeDrop === index}
                  onClick={() => setActiveDrop((current) => current === index ? null : index)}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveDrop(index); }}
                  onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveDrop((current) => current === index ? null : current); }}
                  className="group text-left"
                >
                  <div className="drop-card relative aspect-[4/5] overflow-hidden bg-[#151515]">
                    <div className={`drop-card-inner absolute inset-0 ${activeDrop === index ? "is-flipped" : ""}`}>
                      <div className="drop-card-face absolute inset-0 border border-white/5 bg-[#111111]">
                        <img src={drop.front} alt={`${drop.name} front`} loading="lazy" className="h-full w-full object-contain" />
                      </div>
                      <div className="drop-card-face drop-card-back absolute inset-0 border border-white/5 bg-[#111111]">
                        <img src={drop.back} alt={`${drop.name} back`} loading="lazy" className="h-full w-full object-contain" />
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-center text-[9px] tracking-[0.13em] text-[#eee7df] md:text-[10px]">{drop.name}</p>
                </button>
              ))}
            </div>
            <div className="mt-9 text-center md:mt-12">
              <Link to="/collections" className="inline-flex min-w-[280px] items-center justify-between gap-8 bg-[#e8d9cb] px-8 py-3 text-[11px] tracking-[0.2em] text-[#171311] transition-colors hover:bg-white md:min-w-[375px]">
                EXPLORE THE COLLECTION <span className="text-lg leading-none">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="grid border-y border-white/20 bg-[#0b0b0b] md:min-h-[360px] md:grid-cols-2">
          <div className="relative min-h-[260px] overflow-hidden md:min-h-[360px]">
            <img src={editorialImage} alt="QISSAA capsule editorial detail" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
          </div>
          <div className="flex items-center px-8 py-14 md:px-[12%] md:py-16">
            <div className="max-w-[420px]">
              <p className="text-[9px] tracking-[0.35em] text-[#c9c0b8]">THE CAPSULE</p>
              <h2 className="mt-5 font-serif text-[2.6rem] italic leading-[0.98] tracking-[-0.04em] md:text-[3.1rem]">A festival edit<br />by QISSAA</h2>
              <p className="mt-5 max-w-[350px] text-[13px] leading-6 text-[#c9c0b8]">A limited collection inspired by the culture, the crowd and the sound of Rolling Loud.</p>
              <span className="mt-6 block h-px w-16 bg-[#eee7df]" />
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 divide-y divide-white/30 bg-[#0b0b0b] px-6 py-10 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:px-10 md:py-12">
          <div className="flex flex-col items-center justify-center py-7 sm:py-2">
            <span className="text-3xl">◇</span>
            <p className="mt-3 text-[10px] tracking-[0.24em]">LIMITED DROP</p>
            <p className="mt-2 text-[12px] text-[#c9c0b8]">A special Rolling Loud release</p>
          </div>
          <div className="flex flex-col items-center justify-center py-7 sm:py-2">
            <span className="text-3xl">ϟ</span>
            <p className="mt-3 text-[10px] tracking-[0.24em]">FESTIVAL READY</p>
            <p className="mt-2 text-[12px] text-[#c9c0b8]">Built for the live energy</p>
          </div>
          <div className="flex flex-col items-center justify-center py-7 sm:py-2">
            <span className="text-3xl">∞</span>
            <p className="mt-3 text-[10px] tracking-[0.24em]">QISSAA ORIGINALS</p>
            <p className="mt-2 text-[12px] text-[#c9c0b8]">The sound, the style, the story</p>
          </div>
        </section>
      </main>

      <Footer />
      <style>{`
        .aujla-page footer {
          background: #0b0b0b !important;
          color: #eee7df !important;
          border-color: rgba(255,255,255,.2) !important;
        }
        .aujla-page footer a[aria-label="QISSAA — Weave Your Dreams"] { color: #eee7df !important; }
        .aujla-page footer a[aria-label="QISSAA — Weave Your Dreams"] span:last-child { color: #c9c0b8 !important; }
        .aujla-page footer .text-black { color: #eee7df !important; }
        .aujla-page footer .text-foreground { color: #eee7df !important; }
        .aujla-page footer .text-muted-foreground { color: #aaa19a !important; }
        .drop-card { perspective: 1100px; }
        .drop-card-inner {
          width: 100%; height: 100%; transform-style: preserve-3d;
          transition: transform 620ms cubic-bezier(.22,.75,.25,1);
        }
        .drop-card-inner.is-flipped { transform: rotateY(180deg); }
        .drop-card-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .drop-card-back { transform: rotateY(180deg); }
        @media (prefers-reduced-motion: reduce) { .drop-card-inner { transition-duration: 1ms; } }
      `}</style>
    </div>
  );
}
