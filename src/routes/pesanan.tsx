import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/pesanan")({
  head: () => ({
    meta: [
      { title: "Pesanan · Revalt" },
      { name: "description", content: "Pesanan — prototipe Revalt." },
      { property: "og:title", content: "Pesanan · Revalt" },
      { property: "og:description", content: "Pesanan — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Pesanan</PageTitle>,
});
