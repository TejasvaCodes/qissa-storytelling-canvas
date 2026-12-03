import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../MFLJ main.jpeg";
import stud from "../../MFLJ stud.jpeg";
import pf1 from "../../MFLJ pf1.jpeg";

const product = {
  id: "maroon-faux-leather-jacket",
  name: "Maroon Faux Leather Jacket",
  category: "Jacket",
  number: "12",
  price: 1199,
  originalPrice: 1713,
  description: "A rich maroon faux leather jacket that adds depth and character to your everyday wardrobe.",
  views: [
    { src: stud, alt: "Maroon Faux Leather Jacket — studio" },
    { src: pf1, alt: "Maroon Faux Leather Jacket — alternate view" },
    { src: main, alt: "Maroon Faux Leather Jacket — additional view" },
  ],
};

export const Route = createFileRoute("/maroon-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Maroon Faux Leather Jacket — QISSAA" },
    { name: "description", content: "Maroon Faux Leather Jacket by QISSAA. A distinctive everyday layer." },
    { property: "og:title", content: "Maroon Faux Leather Jacket — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
