import { createFileRoute } from "@tanstack/react-router";
import { ExclusiveDropPage } from "@/components/qissa/exclusive-drop-page";
import front from "../../drop2_front.jpeg";
import back from "../../drop2_back.jpeg";

export const Route = createFileRoute("/drop-02")({
  head: () => ({ meta: [{ title: "P-Pop Culture Tee — The Aujla Edit | QISSAA" }, { name: "description", content: "Drop 02 from the exclusive QISSAA Aujla Edit capsule." }] }),
  component: () => <ExclusiveDropPage drop={{ id: "aujla-drop-02", number: "02", name: "P-POP CULTURE TEE", front, back, note: "A nod to the sound, the scene and the culture. Part of the limited AUJLA EDIT capsule.", next: "/drop-03" }} />,
});
