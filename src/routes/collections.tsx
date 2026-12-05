import { Link, createFileRoute } from "@tanstack/react-router";

import { Nav } from "@/components/qissa/nav";
import { Footer, Newsletter } from "@/components/qissa/sections";
import { useReveal } from "@/hooks/use-reveal";

import bcjStud from "../../BCJ stud.jpeg";
import mrjStud from "../../MRJ stud.jpeg";
import gpjStud from "../../GPJ stud.png";
import bfjStud from "../../BFJ stud.png";
import bhStud from "../../BH stud.png";
import whStud from "../../WH stud.png";
import hbhMain from "../../HBH main.jpeg";
import hwhMain from "../../HWH main.jpeg";
import bwhStud from "../../BWH stud.png";
import bfljStud from "../../BFLJ stud.jpeg";
import rfljStud from "../../RFLJ stud.jpeg";
import mfljStud from "../../MFLJ stud.jpeg";
import drop1Front from "../../drop1_front.jpeg";
import drop2Front from "../../drop2_front.jpeg";
import drop3Front from "../../drop3_front.jpeg";
import drop4Front from "../../drop4_front.jpeg";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — QISSAA Leather Outerwear" },
      { name: "description", content: "Browse the QISSAA collection: leather outerwear, shearling and quilted pieces made in limited numbers by our atelier." },
      { property: "og:title", content: "Collections — QISSAA" },
      { property: "og:description", content: "Leather outerwear made in limited numbers. Wear Your Story." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CollectionsPage,
});

const exclusiveDrops = [
  { img: drop1Front, name: "One of 5-7 Things Tee", number: "01", to: "/drop-01" as const },
  { img: drop2Front, name: "P-Pop Culture Tee", number: "02", to: "/drop-02" as const },
  { img: drop3Front, name: "Welcome Tee", number: "03", to: "/drop-03" as const },
  { img: drop4Front, name: "Mainu Tere Na Pyaar Tee", number: "04", to: "/drop-04" as const },
];

const pieces = [
  { img: bcjStud, name: "Black Crocodile", cat: "Jacket", price: "₹ 2,580", mrp: 4300, discount: "40%", to: "/velocita" as const },
  { img: mrjStud, name: "Marlboro Red", cat: "Jacket", price: "₹ 2,460", mrp: 4100, discount: "40%", to: "/notte-bomber" as const },
  { img: gpjStud, name: "Porsche Green", cat: "Jacket", price: "₹ 2,580", mrp: 4300, discount: "40%", to: "/strada-blouson" as const },
  { img: bfjStud, name: "Black Ferrari", cat: "Jacket", price: "₹ 2,460", mrp: 4100, discount: "40%", to: "/alba-shearling" as const },
  { img: bhStud, name: "Black Henley", cat: "Henley", price: "₹ 800", mrp: 1143, discount: "30%", to: "/riposo-quilted" as const },
  { img: whStud, name: "White Henley", cat: "Henley", price: "₹ 800", mrp: 1143, discount: "30%", to: "/sera-moto" as const },
  { img: hbhMain, name: "Half black Henley", cat: "Henley", price: "₹ 800", mrp: 1143, discount: "30%", to: "/mezzanotte-coat" as const },
  { img: hwhMain, name: "Half white Henley", cat: "Henley", price: "₹ 800", mrp: 1143, discount: "30%", to: "/corso-overshirt" as const },
  { img: bwhStud, name: "Black Waffle Henley", cat: "Henley", price: "₹ 800", mrp: 1143, discount: "30%", to: "/black-waffle-henley" as const },
  { img: bfljStud, name: "Obsidian Faux", cat: "Jacket", price: "₹ 1,199", mrp: 1713, discount: "30%", to: "/black-faux-leather-jacket" as const },
  { img: rfljStud, name: "Crimson Noir Faux", cat: "Jacket", price: "₹ 1,199", mrp: 1713, discount: "30%", to: "/red-faux-leather-jacket" as const },
  { img: mfljStud, name: "Oxblood Faux", cat: "Jacket", price: "₹ 1,199", mrp: 1713, discount: "30%", to: "/maroon-faux-leather-jacket" as const },
];

function CollectionsPage() {
  useReveal();

  return (
    <div id="top" className="overflow-x-hidden">
      <Nav />
      <main>
        <section className="pt-40 md:pt-56">
          <div className="shell">
            <p data-reveal className="reveal eyebrow">QISSAA · THE COLLECTION</p>
            <h1 data-reveal className="reveal display mt-8 text-[2.8rem] md:text-[5rem]">Collections</h1>
            <p data-reveal className="reveal mt-12 max-w-[52ch] leading-[2] text-muted-foreground">
              Explore the QISSAA collection — considered leather outerwear and everyday essentials, designed with character and made to become part of your story.
            </p>
          </div>
        </section>

        <section className="mt-20 md:mt-24">
          <div className="shell">
            <div className="mb-12 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
              <div>
                <p data-reveal className="reveal eyebrow">01 · LIMITED CAPSULE</p>
                <h2 data-reveal className="reveal display mt-4 text-[2.4rem] md:text-[4rem]">The Aujla Edit</h2>
                <p data-reveal className="reveal mt-5 max-w-[48ch] text-sm leading-[1.9] text-muted-foreground">Four exclusive graphic tees. One capsule. Discover the QISSAA × AUJLA EDIT, available while this release lasts.</p>
              </div>
              <p className="eyebrow text-muted-foreground">EXCLUSIVE RELEASE · ₹ 799 EACH</p>
            </div>
            <div className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-2">
              {exclusiveDrops.map((drop) => (
                <Link key={drop.number} to={drop.to} data-reveal className="reveal group">
                  <div className="zoom-frame relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#111]">
                    <img src={drop.img} alt={drop.name} loading="lazy" className="block h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]" />
                    <span className="absolute left-4 top-4 border border-white/35 bg-black/65 px-3 py-2 text-[8px] tracking-[0.2em] text-white">DROP {drop.number}</span>
                    <span className="absolute bottom-4 right-4 bg-black/75 px-3 py-2 text-[8px] tracking-[0.2em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">DISCOVER ↗</span>
                  </div>
                  <p className="mt-6 font-serif text-2xl md:text-3xl font-light">{drop.name}</p>
                  <p className="eyebrow mt-2">THE AUJLA EDIT · EXCLUSIVE TEE</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-2 text-sm tracking-wide"><span>₹ 799</span><span className="text-xs text-muted-foreground">LIMITED CAPSULE</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>



        <section className="mt-24 md:mt-32">
          <div className="shell">
            <div className="mb-12 md:mb-16">
              <p data-reveal className="reveal eyebrow">02 · OUTERWEAR</p>
              <h2 data-reveal className="reveal display mt-4 text-[2.4rem] md:text-[4rem]">Jackets</h2>
            </div>
            <div className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
              {pieces.filter((p) => p.cat === "Jacket").map((p) => (
                <Link key={p.name} to={p.to} data-reveal className="reveal group">
                  <div className="zoom-frame relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-transparent">
                    <img src={p.img} alt={`${p.name} — ${p.cat}`} loading="lazy" className={`block h-full w-full object-contain transition-transform duration-500 ${p.name === "Porsche Green" ? "scale-[1.08]" : ""}`} />
                  </div>
                  <p className="font-serif mt-6 text-xl font-light">{p.name}</p>
                  <p className="eyebrow mt-2">{p.cat}</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-2 text-sm tracking-wide"><span className="text-muted-foreground line-through">₹ {p.mrp.toLocaleString("en-IN")}</span><span>{p.price}</span><span className="text-xs text-muted-foreground">{p.discount} OFF</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-32 md:mt-40">
          <div className="shell">
            <div className="mb-12 md:mb-16">
              <p data-reveal className="reveal eyebrow">03 · EVERYDAY ESSENTIALS</p>
              <h2 data-reveal className="reveal display mt-4 text-[2.4rem] md:text-[4rem]">Henleys</h2>
            </div>
            <div className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
              {pieces.filter((p) => p.cat === "Henley").map((p) => (
                <Link key={p.name} to={p.to} data-reveal className="reveal group">
                  <div className={`zoom-frame relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-transparent ${p.name === "Half black Henley" || p.name === "Half white Henley" ? "bg-black" : ""}`}>
                    <img src={p.img} alt={`${p.name} — ${p.cat}`} loading="lazy" className={`block h-full w-full object-contain transition-transform duration-500 ${p.name === "Half black Henley" || p.name === "Half white Henley" ? "scale-[1.22] opacity-45" : ""}`} />
                    {(p.name === "Half black Henley" || p.name === "Half white Henley") && (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/15 font-sans text-sm font-semibold uppercase tracking-[0.28em] text-white">Sold Out</span>
                    )}
                  </div>
                  <p className="font-serif mt-6 text-xl font-light">{p.name}</p>
                  <p className="eyebrow mt-2">{p.cat}</p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-2 text-sm tracking-wide"><span className="text-muted-foreground line-through">₹ {p.mrp.toLocaleString("en-IN")}</span><span>{p.price}</span><span className="text-xs text-muted-foreground">{p.discount} OFF</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-40 md:mt-64">
          <Newsletter />
        </div>
      </main>
      <Footer />
    </div>
  );
}
