import { createFileRoute } from "@tanstack/react-router";
import { ExclusiveDropPage } from "@/components/qissa/exclusive-drop-page";
import front from "../../drop1_front.jpeg";
import back from "../../drop1_back.jpeg";

export const Route = createFileRoute("/drop-01")({
  head: () => ({ meta: [{ title: "One of 5-7 Things Tee — The Aujla Edit | QISSAA" }, { name: "description", content: "Drop 01 from the exclusive QISSAA Aujla Edit capsule." }] }),
  component: () => <ExclusiveDropPage drop={{ id: "aujla-drop-01", number: "01", name: "ONE OF 5-7 THINGS TEE", front, back, note: "A statement piece from the AUJLA EDIT. An exclusive capsule release made for the culture.", next: "/drop-02" }} />,
});
