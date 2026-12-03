import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../RFLJ main.jpeg";
import stud from "../../RFLJ stud.jpeg";
import pf1 from "../../RFLJ pf1.jpeg";

const product = {
  id: "red-faux-leather-jacket",
  name: "Red Faux Leather Jacket",
  category: "Jacket",
  number: "11",
  price: 1199,
  originalPrice: 1713,
  description: "A bold red faux leather jacket made to stand out while keeping your everyday style effortless.",
  views: [
    { src: stud, alt: "Red Faux Leather Jacket — studio" },
    { src: pf1, alt: "Red Faux Leather Jacket — alternate view" },
    { src: main, alt: "Red Faux Leather Jacket — additional view" },
  ],
};

export const Route = createFileRoute("/red-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Red Faux Leather Jacket — QISSAA" },
    { name: "description", content: "Red Faux Leather Jacket by QISSAA. A bold statement layer." },
    { property: "og:title", content: "Red Faux Leather Jacket — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
