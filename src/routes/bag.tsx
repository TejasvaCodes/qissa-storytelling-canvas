import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { createOrder } from "@/lib/create-order.functions";
import { useCart } from "@/lib/cart";
import { Nav } from "@/components/qissa/nav";
import { Footer } from "@/components/qissa/sections";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/bag")({
  head: () => ({
    meta: [
      { title: "Your Bag — QISSAA" },
      { name: "description", content: "Review your QISSAA selection and continue to secure WhatsApp checkout." },
      { property: "og:title", content: "Your Bag — QISSAA" },
      { property: "og:description", content: "Review your selection and continue to WhatsApp checkout." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BagPage,
});

const inr = (n: number) => `₹ ${n.toLocaleString("en-IN")}`;
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "");

type CustomerDetails = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

const emptyDetails: CustomerDetails = { name: "", phone: "", email: "", address: "", city: "", state: "", pincode: "" };

function BagPage() {
  useReveal();
  const { items, itemCount, subtotal, setQuantity, removeItem, clear } = useCart();
  const [details, setDetails] = useState<CustomerDetails>(emptyDetails);
  const [showDetails, setShowDetails] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [orderCreated, setOrderCreated] = useState("");

  const update = (field: keyof CustomerDetails, value: string) => setDetails((current) => ({ ...current, [field]: value }));

  const checkoutOnWhatsApp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckoutError("");
    setOrderCreated("");
    if (!items.length || !Object.values(details).every((value) => value.trim())) return;
    if (!WHATSAPP_NUMBER) {
      setCheckoutError("WhatsApp is not connected yet. Configure VITE_WHATSAPP_NUMBER to enable checkout.");
      return;
    }

    setSubmitting(true);
    try {
      const { orderNumber } = await createOrder({
        data: {
          customer: details,
          items: items.map((item) => ({ id: item.id, name: item.name, colour: item.colour, size: item.size, price: item.price, qty: item.qty, customization: item.customization ?? "" })),
          subtotal,
        },
      });

      const productLines = items.map((item, index) => [
        `${index + 1}. ${item.name}`,
        `   Colour: ${item.colour}`,
        `   Size: ${item.size}`,
        `   Qty: ${item.qty}`,
        `   Price: ${inr(item.price * item.qty)}`,
        ...(item.customization?.trim()
          ? [`   Customization: ${item.customization.trim()}`, "   Note: Customization may affect the final price."]
          : []),
      ].join("\n"));

      const message = [
        `Hi QISSAA, I'd like to place order ${orderNumber}.`,
        "",
        "ORDER SUMMARY",
        "────────────────",
        ...productLines,
        "",
        `Total: ${inr(subtotal)}`,
        "Delivery: Complimentary",
        "Payment status: Pending",
        "",
        "CUSTOMER DETAILS",
        "────────────────",
        `Name: ${details.name}`,
        `WhatsApp / Phone: ${details.phone}`,
        `Email: ${details.email}`,
        `Address: ${details.address}`,
        `City: ${details.city}`,
        `State: ${details.state}`,
        `Pincode: ${details.pincode}`,
        "",
        "Please confirm my order and share the secure payment link.",
      ].join("\n");

      const url = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
      clear();
      window.location.assign(url);
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "We couldn't create your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const validDetails = Object.values(details).every((value) => value.trim().length > 0);

  return (
    <div id="top" className="overflow-x-hidden">
      <Nav />
      <main>
        <section className="pt-40 md:pt-52"><div className="shell"><p data-reveal className="reveal eyebrow">{itemCount} {itemCount === 1 ? "piece" : "pieces"}</p><h1 data-reveal className="reveal display mt-8 text-[2.6rem] md:text-[4rem]">Your Bag</h1></div></section>
        <section className="mt-20 md:mt-28">
          <div className="shell grid gap-20 lg:grid-cols-[1fr_360px] lg:gap-24">
            <div>
              {items.length === 0 ? (
                <div className="border-t border-border py-24"><p className="text-muted-foreground">Your bag is empty for now.</p><Link to="/collections" className="eyebrow link-underline mt-8 inline-block text-foreground">Browse the collection</Link></div>
              ) : (
                <ul>{items.map((item) => <li key={`${item.id}-${item.colour}-${item.size}-${item.customization ?? ""}`} data-reveal className="reveal grid grid-cols-[104px_1fr] gap-8 border-t border-border py-10 sm:grid-cols-[140px_1fr]">
                  <div className="zoom-frame bg-secondary"><img src={item.img} alt={item.name} loading="lazy" width={560} height={700} className="aspect-[4/5] w-full object-cover" /></div>
                  <div className="flex flex-col justify-between gap-8"><div className="flex items-start justify-between gap-6"><div><p className="font-serif text-xl font-light">{item.name}</p><p className="eyebrow mt-3">{item.colour} — Size {item.size}</p>{item.customization?.trim() && <p className="mt-3 max-w-[48ch] whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground">Customization: {item.customization}</p>}</div><p className="shrink-0 text-sm tracking-wide">{inr(item.price * item.qty)}</p></div><div className="flex items-center justify-between gap-6"><div className="flex items-center gap-6 text-sm"><button aria-label={`Decrease quantity of ${item.name}`} onClick={() => setQuantity(item.id, item.size, -1, item.customization)} className="text-muted-foreground transition-colors hover:text-foreground">—</button><span className="tracking-[0.14em]">{item.qty}</span><button aria-label={`Increase quantity of ${item.name}`} onClick={() => setQuantity(item.id, item.size, 1, item.customization)} className="text-muted-foreground transition-colors hover:text-foreground">+</button></div><button onClick={() => removeItem(item.id, item.size, item.customization)} className="eyebrow link-underline text-foreground">Remove</button></div></div>
                </li>)}</ul>
              )}
            </div>
            <aside data-reveal className="reveal h-fit bg-secondary p-8 lg:sticky lg:top-32 lg:p-10">
              <p className="eyebrow">Order Summary</p>
              <dl className="mt-10 space-y-6 text-sm"><div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="tracking-wide">{inr(subtotal)}</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Insured Delivery</dt><dd className="tracking-wide">Complimentary</dd></div><div className="flex justify-between"><dt className="text-muted-foreground">Duties & Taxes</dt><dd className="tracking-wide">Included</dd></div></dl>
              <div className="mt-10 flex items-baseline justify-between border-t border-border pt-8"><p className="eyebrow">Total</p><p className="font-serif text-2xl font-light">{inr(subtotal)}</p></div>
              {items.length > 0 && !showDetails && <button onClick={() => setShowDetails(true)} className="lift eyebrow mt-12 w-full bg-foreground py-5 !text-primary-foreground hover:bg-accent">Continue to Delivery</button>}
              {items.length > 0 && showDetails && (
                <form onSubmit={checkoutOnWhatsApp} className="mt-10 space-y-7">
                  <div><p className="eyebrow mb-5">Delivery Details</p><p className="text-xs leading-relaxed text-muted-foreground">Your details are saved to the QISSAA order record when you submit. We never ask for your password here.</p></div>
                  {(["name", "phone", "email", "address", "city", "state", "pincode"] as const).map((field) => (
                    <label key={field} className="block"><span className="eyebrow">{field === "pincode" ? "Pincode" : field === "phone" ? "WhatsApp / Phone" : field.charAt(0).toUpperCase() + field.slice(1)}</span><input required value={details[field]} onChange={(e) => update(field, e.target.value)} type={field === "email" ? "email" : field === "phone" || field === "pincode" ? "tel" : "text"} inputMode={field === "phone" || field === "pincode" ? "numeric" : undefined} className="mt-3 w-full border-b border-border bg-transparent py-3 text-sm tracking-wide outline-none transition-colors focus:border-accent" /></label>
                  ))}
                  {checkoutError && <p role="alert" className="text-xs leading-relaxed text-red-700">{checkoutError}</p>}
                  {orderCreated && <p role="status" className="border border-border bg-background p-4 text-xs leading-relaxed text-foreground">Order <strong>{orderCreated}</strong> was saved successfully in the QISSAA database. WhatsApp is not connected yet, so your bag has been kept intact for testing.</p>}
                  <div className="rounded-sm border border-accent/40 bg-background px-5 py-5 shadow-sm">
                    <p className="eyebrow mb-3 text-accent">IMPORTANT — WHATSAPP CHECKOUT</p>
                    <p className="text-sm leading-relaxed text-foreground">After clicking <strong>Continue to WhatsApp</strong>, a new page will open asking you to open WhatsApp. Tap <strong>Open App</strong> or <strong>Continue to WhatsApp Web</strong> to proceed with your order and complete the payment.</p>
                  </div>
                  <button type="submit" disabled={!validDetails || submitting} className="lift eyebrow w-full bg-foreground py-5 !text-primary-foreground hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40">{submitting ? "Creating Order…" : orderCreated ? "Create Another Test Order" : "Continue to WhatsApp"}</button>
                  <button type="button" onClick={() => setShowDetails(false)} disabled={submitting} className="eyebrow link-underline text-foreground disabled:opacity-40">Back to summary</button>
                </form>
              )}
              <Link to="/collections" className="eyebrow link-underline mt-8 inline-block text-foreground">Continue Browsing</Link>
              <p className="mt-12 max-w-[34ch] text-xs leading-relaxed text-muted-foreground">Your cart is saved on this device. Payment is completed securely after your order is confirmed on WhatsApp.</p>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
