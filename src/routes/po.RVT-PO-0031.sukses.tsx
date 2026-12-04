import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "../components/revalt/PageTitle";

export const Route = createFileRoute("/po/RVT-PO-0031/sukses")({
  head: () => ({
    meta: [
      { title: "PO diterima · Revalt" },
      { name: "description", content: "PO diterima — prototipe Revalt." },
      { property: "og:title", content: "PO diterima · Revalt" },
      { property: "og:description", content: "PO diterima — prototipe Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <PageTitle>PO diterima</PageTitle>,
});
