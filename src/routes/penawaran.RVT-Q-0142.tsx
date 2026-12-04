import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/penawaran/RVT-Q-0142")({
  head: () => ({
    meta: [
      { title: "RVT-Q-0142 · Revalt" },
      { name: "description", content: "RVT-Q-0142 — prototipe Revalt." },
      { property: "og:title", content: "RVT-Q-0142 · Revalt" },
      { property: "og:description", content: "RVT-Q-0142 — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>RVT-Q-0142</PageTitle>,
});
