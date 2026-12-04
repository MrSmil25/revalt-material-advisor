import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/pesanan/RVT-PO-0031")({
  head: () => ({
    meta: [
      { title: "RVT-PO-0031 · Revalt" },
      { name: "description", content: "RVT-PO-0031 — prototipe Revalt." },
      { property: "og:title", content: "RVT-PO-0031 · Revalt" },
      { property: "og:description", content: "RVT-PO-0031 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>RVT-PO-0031</PageTitle>,
});
