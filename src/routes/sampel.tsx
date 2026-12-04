import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/sampel")({
  head: () => ({
    meta: [
      { title: "Sampel · Revalt" },
      { name: "description", content: "Sampel — prototipe Revalt." },
      { property: "og:title", content: "Sampel · Revalt" },
      { property: "og:description", content: "Sampel — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Sampel</PageTitle>,
});
