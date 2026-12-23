import type { ReactNode } from "react";
import { Check } from "lucide-react";

/* Product mock-ups: illustrations of each build, not live screenshots. */

export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-line bg-page shadow-2xl shadow-brand/10 dark:bg-[#0b1438] dark:shadow-black/40">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-subtle px-3 py-1 font-ui text-[10px] text-body dark:bg-white/5">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

function StatusPill({ tone, children }: { tone: "ok" | "wait" | "info"; children: ReactNode }) {
  const tones = {
    ok: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
    wait: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
    info: "bg-brand-mid/10 text-brand dark:text-brand-cyan",
  };
  return (
    <span className={`rounded-full px-2 py-0.5 text-[9px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function MedoraMockup() {
  const nav = ["Dashboard", "Bookings", "Doctors", "Services", "Branches", "Staff & roles"];
  const rows: { time: string; service: string; doc: string; status: ["ok" | "wait" | "info", string] }[] = [
    { time: "09:00", service: "General consultation", doc: "AR", status: ["ok", "Confirmed"] },
    { time: "09:30", service: "Follow-up check", doc: "JL", status: ["ok", "Confirmed"] },
    { time: "10:15", service: "Dental cleaning", doc: "MS", status: ["wait", "Pending"] },
    { time: "11:00", service: "Online booking", doc: "AR", status: ["info", "New"] },
  ];
  return (
    <BrowserFrame url="app.medora / dashboard">
      <div className="flex min-h-[17rem] font-ui">
        <aside className="hidden w-36 shrink-0 border-r border-line p-3 sm:block">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-5 w-5 rounded-md bg-linear-to-br from-brand-mid to-brand" />
            <span className="text-xs font-bold text-heading">Medora</span>
          </div>
          <ul className="space-y-1">
            {nav.map((item, i) => (
              <li
                key={item}
                className={`rounded-md px-2 py-1.5 text-[10px] ${
                  i === 0 ? "bg-brand text-white" : "text-body"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex-1 p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold text-heading">Today</p>
            <span className="rounded-md bg-brand px-2 py-1 text-[9px] font-semibold text-white">
              + New booking
            </span>
          </div>
          <div className="mb-4 grid grid-cols-3 gap-2">
            {[
              ["Bookings", "24"],
              ["Doctors in", "6"],
              ["Branches", "3"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-line p-2.5">
                <p className="text-[9px] text-body">{label}</p>
                <p className="mt-1 text-base font-bold text-heading">{value}</p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-lg border border-line">
            {rows.map((r) => (
              <div
                key={r.time}
                className="flex items-center gap-3 border-b border-line-soft px-3 py-2 last:border-0"
              >
                <span className="w-9 text-[10px] font-semibold text-heading">{r.time}</span>
                <span className="flex-1 truncate text-[10px] text-body">{r.service}</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-mid/15 text-[8px] font-bold text-brand dark:text-brand-cyan">
                  {r.doc}
                </span>
                <StatusPill tone={r.status[0]}>{r.status[1]}</StatusPill>
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function KenzoMockup() {
  type Order = { id: string; who: string; items: number; packed: number; changed?: boolean };
  const columns: { name: string; orders: Order[] }[] = [
    {
      name: "New",
      orders: [
        { id: "#1052", who: "Teacher", items: 3, packed: 0 },
        { id: "#1053", who: "Parent", items: 2, packed: 0 },
      ],
    },
    {
      name: "Packing",
      orders: [
        { id: "#1049", who: "Parent", items: 5, packed: 3 },
        { id: "#1050", who: "Teacher", items: 3, packed: 1 },
      ],
    },
    {
      name: "Packed",
      orders: [
        { id: "#1046", who: "Teacher", items: 4, packed: 4 },
        // Customer edited after packing: flagged to repack before delivery
        { id: "#1047", who: "Parent", items: 4, packed: 3, changed: true },
      ],
    },
  ];
  return (
    <BrowserFrame url="kenzo yumfood / orders">
      <div className="p-4 font-ui">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-heading">Today&apos;s orders</p>
          <StatusPill tone="info">Next school delivery</StatusPill>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {columns.map((col) => (
            <div key={col.name} className="rounded-lg bg-subtle p-2 dark:bg-white/[0.03]">
              <p className="mb-2 text-[9px] font-semibold tracking-wide text-body uppercase">
                {col.name} · {col.orders.length}
              </p>
              <div className="space-y-2">
                {col.orders.map((o) => {
                  const done = o.packed === o.items;
                  return (
                    <div
                      key={o.id}
                      className={`rounded-md border bg-page p-2 dark:bg-[#0b1438] ${
                        o.changed ? "border-amber-400/60" : "border-line"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-heading">{o.id}</span>
                        {done && !o.changed && <Check className="h-3 w-3 text-emerald-500" />}
                      </div>
                      <p className="mt-0.5 text-[9px] text-body">
                        {o.who} · {o.packed}/{o.items} packed
                      </p>
                      {o.changed && (
                        <p className="mt-1 inline-block rounded-full bg-amber-500/10 px-1.5 py-0.5 text-[8px] font-semibold text-amber-600 dark:text-amber-300">
                          Order changed · repack
                        </p>
                      )}
                      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                        <div
                          className={`h-full rounded-full bg-linear-to-r ${
                            o.changed ? "from-amber-500 to-amber-300" : "from-brand to-brand-cyan"
                          }`}
                          style={{ width: `${(o.packed / o.items) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

export function RentalsMockup() {
  const days = Array.from({ length: 14 }, (_, i) => i + 8);
  const channels: { name: string; bars: { start: number; span: number; tone: string }[] }[] = [
    { name: "Direct", bars: [{ start: 1, span: 3, tone: "from-brand to-brand-mid" }, { start: 10, span: 4, tone: "from-brand to-brand-mid" }] },
    { name: "Airbnb", bars: [{ start: 4, span: 4, tone: "from-brand-mid to-brand-cyan" }] },
    { name: "Booking.com", bars: [{ start: 8, span: 2, tone: "from-sky-500 to-brand-cyan" }] },
    { name: "Agoda", bars: [{ start: 12, span: 3, tone: "from-indigo-500 to-brand-mid" }] },
  ];
  return (
    <BrowserFrame url="rentals / availability">
      <div className="p-4 font-ui">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-xs font-semibold text-heading">Availability · Dec</p>
          <StatusPill tone="ok">iCal synced · 2 min ago</StatusPill>
        </div>
        <div className="grid grid-cols-[4.5rem_repeat(14,minmax(0,1fr))] items-center gap-y-2 text-[9px]">
          <span />
          {days.map((d) => (
            <span key={d} className="text-center text-body">
              {d}
            </span>
          ))}
          {channels.map((ch) => (
            <div key={ch.name} className="contents">
              <span className="truncate pr-2 font-semibold text-heading">{ch.name}</span>
              <div className="relative col-span-14 h-5 rounded bg-subtle dark:bg-white/[0.03]">
                {ch.bars.map((b) => (
                  <span
                    key={b.start}
                    className={`absolute top-0.5 bottom-0.5 rounded bg-linear-to-r ${b.tone}`}
                    style={{
                      left: `${((b.start - 1) / 14) * 100}%`,
                      width: `${(b.span / 14) * 100}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

