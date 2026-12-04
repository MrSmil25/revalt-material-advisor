import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/advisor/hasil")({
  head: () => ({
    meta: [
      { title: "Hasil · Revalt" },
      { name: "description", content: "Hasil — prototipe Revalt." },
      { property: "og:title", content: "Hasil · Revalt" },
      { property: "og:description", content: "Hasil — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Hasil</PageTitle>,
});
