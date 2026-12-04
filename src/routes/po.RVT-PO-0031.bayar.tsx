import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/po/RVT-PO-0031/bayar")({
  head: () => ({
    meta: [
      { title: "Bayar uang muka · Revalt" },
      { name: "description", content: "Bayar uang muka — prototipe Revalt." },
      { property: "og:title", content: "Bayar uang muka · Revalt" },
      { property: "og:description", content: "Bayar uang muka — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Bayar uang muka</PageTitle>,
});
