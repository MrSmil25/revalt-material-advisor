import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/akun")({
  head: () => ({
    meta: [
      { title: "Akun · Revalt" },
      { name: "description", content: "Akun — prototipe Revalt." },
      { property: "og:title", content: "Akun · Revalt" },
      { property: "og:description", content: "Akun — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>Akun</PageTitle>,
});
