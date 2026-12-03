import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../RFLJ main.jpeg";
import stud from "../../RFLJ stud.jpeg";
import pf1 from "../../RFLJ pf1.jpeg";

const product = {
  id: "red-faux-leather-jacket",
  name: "Crimson Noir Faux",
  category: "Jacket",
  number: "11",
  price: 1199,
  originalPrice: 1713,
  description: "A bold red faux leather jacket made to stand out while keeping your everyday style effortless.",
  views: [
    { src: stud, alt: "Crimson Noir Faux — studio" },
    { src: pf1, alt: "Crimson Noir Faux — alternate view" },
    { src: main, alt: "Crimson Noir Faux — additional view" },
  ],
};

export const Route = createFileRoute("/red-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Crimson Noir Faux — QISSAA" },
    { name: "description", content: "Crimson Noir Faux by QISSAA. A bold statement layer." },
    { property: "og:title", content: "Crimson Noir Faux — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
