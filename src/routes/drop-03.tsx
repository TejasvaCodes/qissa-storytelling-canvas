import { createFileRoute } from "@tanstack/react-router";
import { ExclusiveDropPage } from "@/components/qissa/exclusive-drop-page";
import front from "../../drop3_front.jpeg";
import back from "../../drop3_back.jpeg";

export const Route = createFileRoute("/drop-03")({
  head: () => ({ meta: [{ title: "Welcome Tee — The Aujla Edit | QISSAA" }, { name: "description", content: "Drop 03 from the exclusive QISSAA Aujla Edit capsule." }] }),
  component: () => <ExclusiveDropPage drop={{ id: "aujla-drop-03", number: "03", name: "WELCOME TEE", front, back, note: "A piece that marks your entry into the AUJLA EDIT. An exclusive release from QISSAA.", next: "/drop-04" }} />,
});
