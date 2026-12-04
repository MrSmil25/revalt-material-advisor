import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/penawaran/minta")({
  head: () => ({
    meta: [
      { title: "Minta penawaran · Revalt" },
      { name: "description", content: "Minta penawaran — prototipe Revalt." },
      { property: "og:title", content: "Minta penawaran · Revalt" },
      { property: "og:description", content: "Minta penawaran — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Minta penawaran</PageTitle>,
});
