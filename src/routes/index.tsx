import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Footer } from "@/components/qissa/sections";

import heroImage from "../../prfr.png";
import editorialImage from "../../exact_dark_cinematic_photo_4k.png";

const drops = [
  { number: "01", name: "DROP ONE" },
  { number: "02", name: "DROP TWO" },
  { number: "03", name: "DROP THREE" },
  { number: "04", name: "DROP FOUR" },
];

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
    <div className="min-h-screen overflow-x-hidden bg-[#f4f1eb] text-[#171717]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f4f1eb]">
        <div className="flex min-h-[76px] items-center justify-between gap-5 px-5 md:px-10">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Campaign navigation">
            <Link to="/collections" className="text-[10px] tracking-[0.16em] hover:opacity-60">SHOP</Link>
            <a href="#the-drops" className="text-[10px] tracking-[0.16em] hover:opacity-60">THE DROPS</a>
            <a href="#campaign-image" className="text-[10px] tracking-[0.16em] hover:opacity-60">CAMPAIGN</a>
          </nav>
          <Link to="/" aria-label="QISSAA home" className="absolute left-1/2 -translate-x-1/2 font-serif text-[2.35rem] leading-none tracking-[-0.08em]">QISSAA</Link>
          <div className="ml-auto flex items-center gap-4">
            <Link to="/original-qissaa" className="text-[9px] tracking-[0.12em] hover:opacity-60 md:text-[10px]">ORIGINAL QISSAA</Link>
            <Link to="/bag" className="text-[10px] tracking-[0.12em] hover:opacity-60">BAG</Link>
          </div>
        </div>
      </header>

      <main className="pt-[76px]">
        <section className="w-full">
          <img src={heroImage} alt="AUJLA EDIT campaign visual" fetchPriority="high" className="block h-[68svh] min-h-[420px] w-full object-cover object-center md:h-[82svh]" />
        </section>

        <section id="the-drops" className="scroll-mt-[76px] bg-[#f4f1eb] px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1600px]">
            <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
              <div>
                <p className="text-[9px] tracking-[0.24em] text-black/50">QISSAA PRESENTS</p>
                <h1 className="mt-3 font-serif text-4xl leading-none tracking-[-0.04em] md:text-6xl">THE AUJLA EDIT</h1>
              </div>
              <p className="hidden text-[10px] tracking-[0.16em] text-black/50 sm:block">THE LIMITED DROP</p>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-12">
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
                  <div className="drop-card relative aspect-[4/5] overflow-hidden bg-[#e8e4dc]">
                    <div className={`drop-card-inner absolute inset-0 ${activeDrop === index ? "is-flipped" : ""}`}>
                      <div className="drop-card-face absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-serif text-6xl text-black/15 md:text-8xl">Q</span>
                        <span className="mt-4 text-[9px] tracking-[0.2em] text-black/45">FRONT IMAGE TO COME</span>
                      </div>
                      <div className="drop-card-face drop-card-back absolute inset-0 flex flex-col items-center justify-center bg-[#d9d4ca]">
                        <span className="font-serif text-6xl text-black/20 md:text-8xl">Q</span>
                        <span className="mt-4 text-[9px] tracking-[0.2em] text-black/45">BACK IMAGE TO COME</span>
                      </div>
                    </div>
                    <span className="absolute left-3 top-3 z-10 text-[9px] tracking-[0.16em] text-black/50">0{index + 1}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[10px] tracking-[0.14em]">{drop.name}</span>
                    <span className="text-[9px] tracking-[0.12em] text-black/45">VIEW DROP</span>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-10 text-center text-[9px] tracking-[0.18em] text-black/40">DROP IMAGES WILL BE ADDED NEXT</p>
          </div>
        </section>

        <section id="campaign-image" className="w-full scroll-mt-[76px]">
          <img src={editorialImage} alt="AUJLA EDIT editorial campaign visual" loading="lazy" className="block h-auto max-h-[1000px] w-full object-cover object-center" />
        </section>
      </main>

      <Footer />
      <style>{`
        .drop-card { perspective: 1100px; }
        .drop-card-inner {
          width: 100%; height: 100%; transform-style: preserve-3d;
          transition: transform 620ms cubic-bezier(.22,.75,.25,1);
        }
        .drop-card-inner.is-flipped { transform: rotateY(180deg); }
        .drop-card-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        .drop-card-back { transform: rotateY(180deg); }
        @media (prefers-reduced-motion: reduce) {
          .drop-card-inner { transition-duration: 1ms; }
        }
      `}</style>
    </div>
  );
}
