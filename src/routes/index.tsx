import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { BoardVisual } from "../components/revalt/BoardVisual";
import { MascotSlot } from "../components/revalt/MascotSlot";
import { CountUp, Reveal } from "../components/revalt/Motion";
import { Sticker } from "../components/revalt/Sticker";
import { calcEstimate } from "../lib/calc";
import { formatRupiah } from "../lib/format";
import { contacts, ORDER_STEPS, orders, projects } from "../lib/sample-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Beranda · Revalt" },
      { name: "description", content: "Proyek dan pesanan papan semen Revalt." },
      { property: "og:title", content: "Beranda · Revalt" },
      { property: "og:description", content: "Proyek dan pesanan papan semen Revalt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const user = contacts[0]!;
  const project = projects[0]!;
  const order = orders[0]!;
  const est = calcEstimate(project.area_m2);
  const stepIndex = ORDER_STEPS.findIndex((s) => s.key === order.current_step);

  return (
    <div className="flex flex-col gap-4">
      <Reveal index={0}>
        <p className="text-label text-muted-foreground">{user.role}</p>
        <h1 className="text-title text-ink">
          <span className="emo">Halo</span>, {user.name}
        </h1>
        <MascotSlot alt="Papan" className="h-28" />
      </Reveal>

      <Reveal index={1}>
        <section className="rounded-3xl bg-deep p-5 text-white shadow-card">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-label text-lime">Proyek</p>
              <h2 className="text-card-title">{project.name}</h2>
              <p className="text-body text-white/85">{project.location}</p>
            </div>
            <Sticker label="12 MM" rotate={5} />
          </div>
          <p className="mt-3 text-body text-white/85">{project.application} · {project.area_m2} m² · butuh {project.needed_by}</p>
          <div className="mt-4 flex items-end gap-3">
            <p className="text-hero text-lime"><CountUp value={est.sheets} format={(n) => Math.round(n).toString()} /></p>
            <p className="pb-2 text-label">lembar</p>
            <BoardVisual className="ml-auto h-16 w-12 rotate-3 !rounded-md" />
          </div>
        </section>
      </Reveal>

      <Reveal index={2}>
        <section className="rounded-3xl bg-card p-5 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-label text-muted-foreground">{order.id} · batch {order.batch_id}</p>
              <h2 className="text-card-title">{ORDER_STEPS[stepIndex]?.label}</h2>
            </div>
            <Sticker label="DP 50%" rotate={-4} />
          </div>
          <ol className="mt-4 flex flex-col gap-2">
            {ORDER_STEPS.map((s, i) => (
              <li key={s.key} className="flex items-center gap-3 text-body">
                <span className={`size-3 shrink-0 rounded-full border-2 border-revalt ${i <= stepIndex ? "bg-revalt" : "bg-card"}`} aria-hidden />
                <span className={i <= stepIndex ? "text-ink" : "text-muted-foreground"}>{s.label}</span>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-2xl bg-pale p-4">
            <p className="text-label text-muted-foreground">total</p>
            <p className="text-card-title">{formatRupiah(est.total)}</p>
          </div>
          <Link to="/pesanan" className="btn-secondary mt-4 w-full">
            Pesanan <ChevronRight className="size-5" strokeWidth={2} aria-hidden />
          </Link>
        </section>
      </Reveal>

      <Reveal index={3}>
        <Link to="/hitung" className="btn-primary w-full">Hitung</Link>
      </Reveal>
    </div>
  );
}
