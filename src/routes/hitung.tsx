import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/hitung")({
  head: () => ({
    meta: [
      { title: "Hitung · Revalt" },
      { name: "description", content: "Hitung — prototipe Revalt." },
      { property: "og:title", content: "Hitung · Revalt" },
      { property: "og:description", content: "Hitung — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Hitung</PageTitle>,
});
