import { useEffect, useMemo, useState } from "react";
import { FiActivity, FiAlertTriangle, FiBarChart2, FiUsers } from "react-icons/fi";
import { getDashboardStats, type DashboardStats, type SummaryMetric } from "../lib/dpiApi";

const fallbackStats: DashboardStats = {
  summary: [
    { label: "Risposte raccolte", value: "120", description: "Dato dimostrativo", icon: "users" },
    { label: "Segnali di disagio", value: "68%", description: "Stress, stanchezza o pressione percepita", icon: "activity" },
    { label: "Rischio burnout", value: "34%", description: "Indicatori da monitorare nel tempo", icon: "alert" },
    { label: "Sintomi psicosomatici", value: "27%", description: "Segnali corpo-mente dichiarati", icon: "chart" },
  ],
  distribution: [
    { label: "Benessere stabile", value: 32, color: "bg-[#2bb673]" },
    { label: "Disagio moderato", value: 41, color: "bg-[#f2c14e]" },
    { label: "Rischio burnout", value: 34, color: "bg-[#ef6f6c]" },
    { label: "Sintomi psicosomatici", value: 27, color: "bg-[#6c63ff]" },
  ],
  highlight: {
    label: "Lettura mock",
    title: "Su 10 persone, circa 7 dichiarano almeno un segnale di disagio legato al lavoro.",
    description: "La sezione reale potra mostrare l'andamento nel tempo, distinguere i segnali di burnout da quelli psicosomatici e aiutare il progetto a formulare proposte basate sui dati raccolti.",
  },
  calculatedAt: new Date().toISOString(),
};

const icons: Record<SummaryMetric["icon"], typeof FiUsers> = {
  users: FiUsers,
  activity: FiActivity,
  alert: FiAlertTriangle,
  chart: FiBarChart2,
};

export default function DataSection() {
  const [stats, setStats] = useState<DashboardStats>(fallbackStats);
  const [source, setSource] = useState<"api" | "fallback">("fallback");

  useEffect(() => {
    let isMounted = true;

    getDashboardStats()
      .then((data) => {
        if (isMounted) {
          setStats(data);
          setSource("api");
        }
      })
      .catch(() => {
        if (isMounted) {
          setStats(fallbackStats);
          setSource("fallback");
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const sourceLabel = useMemo(() => (source === "api" ? "API mock" : "Mock locale"), [source]);

  return (
    <section id="data" className="bg-white px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#f2a900]">
              Dati dell'indagine
            </p>

            <h2 className="text-4xl font-bold text-[#113AB9] md:text-5xl">
              Una fotografia aggregata del benessere mentale al lavoro.
            </h2>
          </div>

          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            Questa anteprima legge le statistiche dal backend quando disponibile. I dati restano aggregati, senza diagnosi e senza informazioni personali identificabili.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {stats.summary.map((item) => {
            const Icon = icons[item.icon];

            return (
              <article key={item.label} className="rounded-lg border border-slate-200 bg-[#f7f8fb] p-6">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-[#113AB9] text-white">
                  <Icon aria-hidden="true" />
                </div>

                <p className="text-4xl font-black text-[#113AB9]">{item.value}</p>
                <h3 className="mt-3 text-lg font-bold text-[#113AB9]">{item.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="rounded-lg border border-slate-200 bg-[#113AB9] p-7 text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f2c14e]">
              {stats.highlight.label}
            </p>
            <p className="mt-5 text-3xl font-bold leading-tight">{stats.highlight.title}</p>
            <p className="mt-5 leading-7 text-white/70">{stats.highlight.description}</p>
          </article>

          <article className="rounded-lg border border-slate-200 bg-[#f7f8fb] p-7">
            <div className="mb-7 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold text-[#113AB9]">Distribuzione dei segnali</h3>
              <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-500 ring-1 ring-slate-200">
                {sourceLabel}
              </span>
            </div>

            <div className="space-y-5">
              {stats.distribution.map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-4 text-sm font-semibold">
                    <span className="text-slate-700">{item.label}</span>
                    <span className="text-[#113AB9]">{item.value}%</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
