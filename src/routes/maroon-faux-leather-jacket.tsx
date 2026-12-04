import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../MFLJ main.jpeg";
import stud from "../../MFLJ stud.jpeg";
import pf1 from "../../MFLJ pf1.jpeg";

const product = {
  id: "maroon-faux-leather-jacket",
  name: "Oxblood Faux",
  category: "Jacket",
  number: "12",
  price: 1199,
  originalPrice: 1713,
  description: "A rich maroon faux leather jacket that adds depth and character to your everyday wardrobe.",
  views: [
    { src: stud, alt: "Oxblood Faux — studio" },
    { src: pf1, alt: "Oxblood Faux — alternate view" },
    { src: main, alt: "Oxblood Faux — additional view" },
  ],
};

export const Route = createFileRoute("/maroon-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Oxblood Faux — QISSAA" },
    { name: "description", content: "Oxblood Faux by QISSAA. A distinctive everyday layer." },
    { property: "og:title", content: "Oxblood Faux — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
