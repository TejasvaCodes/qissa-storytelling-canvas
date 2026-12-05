import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";

export type ExclusiveDrop = {
  id: string;
  number: string;
  name: string;
  front: string;
  back: string;
  note: string;
  next?: string;
};

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export function ExclusiveDropPage({ drop }: { drop: ExclusiveDrop }) {
  const [view, setView] = useState<"front" | "back">("front");
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [sizeChartUnit, setSizeChartUnit] = useState<"inches" | "cm">("inches");
  const { addItem, itemCount } = useCart();
  const image = view === "front" ? drop.front : drop.back;

  const addToBag = () => {
    addItem({ id: drop.id, name: drop.name, colour: "Black", size, price: 799, qty, img: drop.front });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#090909] text-[#eee9e2] selection:bg-[#eee9e2] selection:text-[#090909]">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#090909]/90 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 md:px-12">
          <Link to="/" className="font-serif text-3xl tracking-[-0.08em]">QISSAA</Link>
          <p className="hidden text-[9px] tracking-[0.38em] text-white/55 sm:block">THE AUJLA EDIT · EXCLUSIVE CAPSULE</p>
          <Link to="/bag" className="text-[10px] tracking-[0.2em] transition-opacity hover:opacity-60">BAG ({itemCount})</Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-5 pb-24 pt-28 md:px-12 md:pt-36">
        <div className="mb-8 flex items-center justify-between border-b border-white/15 pb-5">
          <Link to="/" className="text-[9px] tracking-[0.2em] text-white/55 transition-colors hover:text-white">← BACK TO THE AUJLA EDIT</Link>
          <span className="text-[9px] tracking-[0.22em] text-white/55">DROP {drop.number} / 04</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,.8fr)] lg:gap-20">
          <section>
            <div className="relative flex h-[min(78vh,860px)] min-h-[520px] items-center justify-center overflow-hidden border border-white/[0.07] bg-[#111] md:min-h-[760px]">
              <img src={image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl" />
              <img src={image} alt={`${drop.name} — ${view} view`} className="relative z-10 h-full w-full object-contain p-2 md:p-4" />
              <span className="absolute left-5 top-5 z-20 text-[9px] tracking-[0.28em] text-white/50">QISSAA ARCHIVE / 00${drop.number}</span>
              <span className="absolute bottom-5 right-5 z-20 text-[9px] tracking-[0.2em] text-white/45">01 — 02</span>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={() => setView("front")} aria-pressed={view === "front"} className={`border px-6 py-3 text-[9px] tracking-[0.2em] transition-colors ${view === "front" ? "border-[#eee9e2] text-[#eee9e2]" : "border-white/20 text-white/50 hover:border-white/60"}`}>01 / FRONT</button>
              <button type="button" onClick={() => setView("back")} aria-pressed={view === "back"} className={`border px-6 py-3 text-[9px] tracking-[0.2em] transition-colors ${view === "back" ? "border-[#eee9e2] text-[#eee9e2]" : "border-white/20 text-white/50 hover:border-white/60"}`}>02 / BACK</button>
            </div>
          </section>

          <section className="flex flex-col pt-2 lg:pt-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#c8a98b]" />
              <p className="text-[9px] tracking-[0.34em] text-[#c8a98b]">THE AUJLA EDIT · LIMITED RELEASE</p>
            </div>
            <p className="mt-8 text-[10px] tracking-[0.3em] text-white/45">QISSAA ORIGINALS / DROP {drop.number}</p>
            <h1 className="mt-5 max-w-[12ch] font-serif text-5xl font-light leading-[0.98] tracking-[-0.045em] md:text-7xl">{drop.name}</h1>
            <div className="mt-8 flex items-end justify-between border-b border-white/15 pb-7">
              <p className="text-2xl tracking-wide">₹ 799</p>
              <p className="text-[9px] tracking-[0.2em] text-white/45">INCLUSIVE OF TAXES</p>
            </div>
            <p className="mt-8 max-w-[38ch] text-sm leading-7 text-white/60">{drop.note}</p>

            <div className="mt-12">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[9px] tracking-[0.25em]">SELECT SIZE</p>
                <button type="button" onClick={() => setShowSizeChart(true)} className="border-b border-[#c8a98b]/60 pb-1 text-[9px] tracking-[0.15em] text-[#c8a98b] transition-colors hover:text-[#eee9e2]">VIEW SIZE GUIDE ↗</button>
              </div>
              <div className="mt-5 grid grid-cols-6 gap-2">
                {sizes.map((s) => <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s} className={`h-12 border text-[10px] tracking-[0.12em] transition-colors ${size === s ? "border-[#eee9e2] bg-[#eee9e2] text-[#090909]" : "border-white/20 text-white/65 hover:border-white/60"}`}>{s}</button>)}
              </div>
            </div>

            <div className="mt-9 flex items-center justify-between">
              <p className="text-[9px] tracking-[0.25em]">QUANTITY</p>
              <div className="flex items-center gap-7 border border-white/20 px-4 py-3">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty((v) => Math.max(1, v - 1))} className="text-white/60 hover:text-white">−</button>
                <span className="min-w-4 text-center text-xs">{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty((v) => Math.min(9, v + 1))} className="text-white/60 hover:text-white">+</button>
              </div>
            </div>

            <button type="button" onClick={addToBag} className="mt-9 w-full bg-[#eee9e2] py-5 text-[10px] tracking-[0.25em] text-[#090909] transition-colors hover:bg-white">ADD TO BAG — ₹ {(799 * qty).toLocaleString("en-IN")}</button>
            {added && <p role="status" className="mt-4 border border-white/20 px-4 py-3 text-center text-[10px] tracking-[0.16em] text-[#c8a98b]">ADDED TO YOUR BAG · <Link to="/bag" className="underline underline-offset-4">VIEW BAG</Link></p>}

            <div className="mt-12 border-y border-white/15 py-6">
              <p className="text-[9px] tracking-[0.28em] text-[#c8a98b]">NOT JUST ANOTHER TEE.</p>
              <p className="mt-3 max-w-[38ch] text-xs leading-6 text-white/50">A piece from a one-time QISSAA × AUJLA EDIT capsule. Made for the ones who were there — and the ones who get it.</p>
            </div>
            <div className="mt-7 flex items-center justify-between text-[9px] tracking-[0.18em] text-white/45">
              <span>THE AUJLA EDIT / 2026</span>
              {drop.next ? <Link to={drop.next as "/drop-01" | "/drop-02" | "/drop-03" | "/drop-04"} className="text-[#eee9e2] transition-opacity hover:opacity-60">NEXT DROP →</Link> : <Link to="/" className="text-[#eee9e2] transition-opacity hover:opacity-60">BACK TO CAMPAIGN →</Link>}
            </div>
          </section>
        </div>
      </main>
      {showSizeChart && <div className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-black/85 p-3 backdrop-blur-sm sm:p-5" role="presentation" onClick={() => setShowSizeChart(false)}>
        <section role="dialog" aria-modal="true" aria-labelledby="aujla-size-chart-title" className="relative my-auto w-full max-w-4xl border border-[#c8a98b]/35 bg-[#101010] text-[#eee9e2] shadow-2xl shadow-black/60" onClick={(event) => event.stopPropagation()}>
          <button type="button" aria-label="Close size guide" onClick={() => setShowSizeChart(false)} className="absolute right-4 top-3 z-10 text-3xl leading-none text-white/45 transition-colors hover:text-white">×</button>
          <div className="border-b border-white/10 px-4 pb-6 pt-8 text-center sm:px-7 sm:pt-10">
            <p className="font-serif text-4xl tracking-[-0.06em] sm:text-5xl">QISSAA</p>
            <p className="mt-2 text-[8px] tracking-[0.38em] text-[#c8a98b]">THE AUJLA EDIT · EXCLUSIVE CAPSULE</p>
            <h2 id="aujla-size-chart-title" className="mt-6 text-[11px] font-medium tracking-[0.38em] sm:text-sm">SIZE GUIDE</h2>
            <p className="mt-2 text-[10px] tracking-[0.12em] text-white/45">FIND YOUR FIT</p>
            <div className="mx-auto mt-5 inline-flex overflow-hidden border border-white/20">
              <button type="button" onClick={() => setSizeChartUnit("inches")} aria-pressed={sizeChartUnit === "inches"} className={`min-w-24 px-5 py-2 text-[9px] tracking-[0.18em] transition-colors sm:min-w-28 ${sizeChartUnit === "inches" ? "bg-[#c8a98b] text-[#090909]" : "text-white/60 hover:text-white"}`}>INCHES</button>
              <button type="button" onClick={() => setSizeChartUnit("cm")} aria-pressed={sizeChartUnit === "cm"} className={`min-w-24 border-l border-white/20 px-5 py-2 text-[9px] tracking-[0.18em] transition-colors sm:min-w-28 ${sizeChartUnit === "cm" ? "bg-[#c8a98b] text-[#090909]" : "text-white/60 hover:text-white"}`}>CM</button>
            </div>
          </div>
          <div className="px-3 pb-7 pt-5 sm:px-6 sm:pb-9">
            <div className="overflow-x-auto border border-white/10">
              <table className="w-full min-w-[520px] border-collapse text-center">
                <thead className="bg-[#c8a98b] text-[#090909]"><tr><th className="px-3 py-3 text-left text-[10px] font-medium tracking-[0.16em] sm:px-5 sm:py-4">SIZE</th><th className="px-2 py-3 text-[10px] font-medium tracking-[0.12em] sm:py-4">CHEST</th><th className="px-3 py-3 text-[10px] font-medium tracking-[0.12em] sm:py-4">SHOULDER</th><th className="px-3 py-3 text-[10px] font-medium tracking-[0.12em] sm:py-4">LENGTH</th></tr></thead>
                <tbody>{[["XS",38,18,25],["S",40,19,25.5],["M",42,20,26],["L",44,21,26.5],["XL",46,22,27],["XXL",48,23,27.5]].map((row, index) => <tr key={row[0]} className={index % 2 === 0 ? "bg-white/[0.06]" : "bg-[#101010]"}><th className="px-3 py-3 text-left font-serif text-base font-normal text-[#c8a98b] sm:px-5 sm:py-4 sm:text-lg">{row[0]}</th>{row.slice(1).map((value, i) => <td key={i} className="px-2 py-3 text-xs text-white/75 sm:py-4 sm:text-sm">{sizeChartUnit === "cm" ? (Number(value) * 2.54).toFixed(1) : value}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <p className="mt-4 text-center text-[9px] leading-relaxed tracking-[0.08em] text-white/40">GARMENT MEASUREMENTS · {sizeChartUnit === "inches" ? "ALL VALUES IN INCHES" : "ALL VALUES IN CENTIMETRES (CM)"}</p>
            <p className="mt-2 text-center text-[9px] tracking-[0.08em] text-white/35">Measurements may vary slightly due to manual measurement.</p>
          </div>
        </section>
      </div>}
      <footer className="border-t border-white/10 px-5 py-8 text-center text-[9px] tracking-[0.28em] text-white/35">QISSAA © THE AUJLA EDIT</footer>
    </div>
  );
}
