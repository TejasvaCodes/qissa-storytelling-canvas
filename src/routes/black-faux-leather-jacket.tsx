import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../BFLJ main.jpeg";
import stud from "../../BFLJ stud.jpeg";
import pf1 from "../../BFLJ pf1.jpeg";

const product = {
  id: "black-faux-leather-jacket",
  name: "Obsidian Faux",
  category: "Jacket",
  number: "10",
  price: 1199,
  originalPrice: 1713,
  description: "A timeless black faux leather jacket designed to bring an effortless edge to your everyday look.",
  views: [
    { src: stud, alt: "Obsidian Faux — studio" },
    { src: pf1, alt: "Obsidian Faux — alternate view" },
    { src: main, alt: "Obsidian Faux — additional view" },
  ],
};

export const Route = createFileRoute("/black-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Obsidian Faux — QISSAA" },
    { name: "description", content: "Obsidian Faux by QISSAA. A timeless layer for everyday wear." },
    { property: "og:title", content: "Obsidian Faux — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
