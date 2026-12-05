import { createFileRoute } from "@tanstack/react-router";
import { ExclusiveDropPage } from "@/components/qissa/exclusive-drop-page";
import front from "../../drop4_front.jpeg";
import back from "../../drop4_back.jpeg";

export const Route = createFileRoute("/drop-04")({
  head: () => ({ meta: [{ title: "Mainu Tere Na Pyaar Tee — The Aujla Edit | QISSAA" }, { name: "description", content: "Drop 04 from the exclusive QISSAA Aujla Edit capsule." }] }),
  component: () => <ExclusiveDropPage drop={{ id: "aujla-drop-04", number: "04", name: "MAINU TERE NA PYAAR TEE", front, back, note: "A lyrical, culture-led piece from the AUJLA EDIT. The final tee in this four-piece capsule." }} />,
});
