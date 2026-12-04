import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/advisor/")({
  head: () => ({
    meta: [
      { title: "Material Advisor · Revalt" },
      { name: "description", content: "Material Advisor — prototipe Revalt." },
      { property: "og:title", content: "Material Advisor · Revalt" },
      { property: "og:description", content: "Material Advisor — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Material Advisor</PageTitle>,
});
