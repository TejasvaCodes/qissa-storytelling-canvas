import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/qissa/product-page";
import main from "../../BFLJ main.jpeg";
import stud from "../../BFLJ stud.jpeg";
import pf1 from "../../BFLJ pf1.jpeg";

const product = {
  id: "black-faux-leather-jacket",
  name: "Black Faux Leather Jacket",
  category: "Jacket",
  number: "10",
  price: 1199,
  originalPrice: 1713,
  description: "A timeless black faux leather jacket designed to bring an effortless edge to your everyday look.",
  views: [
    { src: stud, alt: "Black Faux Leather Jacket — studio" },
    { src: pf1, alt: "Black Faux Leather Jacket — alternate view" },
    { src: main, alt: "Black Faux Leather Jacket — additional view" },
  ],
};

export const Route = createFileRoute("/black-faux-leather-jacket")({
  head: () => ({ meta: [
    { title: "Black Faux Leather Jacket — QISSAA" },
    { name: "description", content: "Black Faux Leather Jacket by QISSAA. A timeless layer for everyday wear." },
    { property: "og:title", content: "Black Faux Leather Jacket — QISSAA" },
    { property: "og:type", content: "product" },
  ] }),
  component: () => <ProductPage product={product} />,
});
