"use client";

import { Container } from "@/components/ui/Container";
import { useMemo, useState } from "react";

type ItemKey =
  | "daily-direction"
  | "life-blueprint"
  | "basic-kundli"
  | "compatibility"
  | "sade-sati"
  | "consultation-30"
  | "consultation-60";

type Item = {
  key: ItemKey;
  title: string;
  price: number;
  subtitle?: string;
  description: string;
  variant?: "standard" | "consultation";
};

const ITEMS: Item[] = [
  {
    key: "daily-direction",
    title: "Daily Direction",
    price: 199,
    subtitle: "/Month",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    key: "life-blueprint",
    title: "Life Blueprint Report",
    price: 199,
    subtitle: "/Month",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    key: "basic-kundli",
    title: "Basic Kundli",
    price: 199,
    subtitle: "/Month",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    key: "compatibility",
    title: "Compatibility Report",
    price: 199,
    subtitle: "/Month",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    key: "sade-sati",
    title: "Sade Sati Report",
    price: 199,
    subtitle: "/Month",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

const CONSULTATION: Item[] = [
  {
    key: "consultation-30",
    title: "₹199",
    price: 199,
    description: "for 30-Min Consultation",
    variant: "consultation",
  },
  {
    key: "consultation-60",
    title: "₹399",
    price: 399,
    description: "for 60-Min Consultation",
    variant: "consultation",
  },
];

const TAX_RATE = 0.18;

export function PlanBuilder() {
  const [selected, setSelected] = useState<Record<ItemKey, boolean>>({
    "daily-direction": true,
    "life-blueprint": true,
    "basic-kundli": false,
    compatibility: false,
    "sade-sati": true,
    "consultation-30": false,
    "consultation-60": false,
  });

  const selectedItems = useMemo(() => {
    const list: { label: string; price: number }[] = [];
    for (const item of ITEMS) {
      if (selected[item.key]) list.push({ label: item.title, price: item.price });
    }
    const c30 = selected["consultation-30"];
    const c60 = selected["consultation-60"];
    if (c30) list.push({ label: "Consultation (30-Min)", price: 199 });
    if (c60) list.push({ label: "Consultation (60-Min)", price: 399 });
    return list;
  }, [selected]);

  const subtotal = useMemo(
    () => selectedItems.reduce((sum, i) => sum + i.price, 0),
    [selectedItems],
  );
  const tax = useMemo(() => +(subtotal * TAX_RATE).toFixed(2), [subtotal]);
  const total = useMemo(() => +(subtotal + tax).toFixed(2), [subtotal, tax]);

  function toggle(key: ItemKey) {
    setSelected((prev) => {
      // Consultation cards behave like a single-choice group.
      if (key === "consultation-30" || key === "consultation-60") {
        const next = { ...prev, "consultation-30": false, "consultation-60": false };
        next[key] = !prev[key];
        return next;
      }
      return { ...prev, [key]: !prev[key] };
    });
  }

  return (
    <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
      <Container>
        <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
          Build Your Personalized Guidance Plan
        </h2>
        <p className="mx-auto mt-4 max-w-[920px] text-center text-[13px] leading-[1.7] text-[#1B1B1B]/70 sm:text-[14px]">
          Select the services that match your needs and instantly generate a
          custom price tailored to your journey.
        </p>

        <div className="mx-auto mt-10 grid max-w-[1120px] gap-6 lg:grid-cols-[1fr_380px]">
          <div className="grid gap-6 lg:grid-cols-3">
            {ITEMS.map((item) => (
              <ServiceCard
                key={item.key}
                title={item.title}
                price={item.price}
                subtitle={item.subtitle}
                description={item.description}
                selected={selected[item.key]}
                onClick={() => toggle(item.key)}
              />
            ))}

            <ConsultationCard
              selected30={selected["consultation-30"]}
              selected60={selected["consultation-60"]}
              onSelect30={() => toggle("consultation-30")}
              onSelect60={() => toggle("consultation-60")}
            />
          </div>

          <SummaryCard
            items={selectedItems}
            subtotal={subtotal}
            tax={tax}
            total={total}
          />
        </div>
      </Container>
    </section>
  );
}

function ServiceCard({
  title,
  price,
  subtitle,
  description,
  selected,
  onClick,
}: {
  title: string;
  price: number;
  subtitle?: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative text-left rounded-[8px] border bg-white px-5 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)] transition-colors ${
        selected ? "border-[#B55A17] ring-1 ring-[#B55A17]/25" : "border-black/10"
      }`}
    >
      <span
        className={`absolute right-4 top-4 grid size-4 place-items-center rounded-[3px] border ${
          selected ? "border-[#B55A17] bg-[#B55A17]" : "border-black/15 bg-white"
        }`}
        aria-hidden="true"
      >
        {selected ? <CheckSmall /> : null}
      </span>

      <div className="text-[14px] font-semibold text-[#1B1B1B]">{title}</div>
      <div className="mt-2 flex items-end gap-2">
        <div className="font-[var(--font-display)] text-[28px] leading-none text-[#1B1B1B]">
          ₹{price}
        </div>
        {subtitle ? (
          <div className="pb-1 text-[10px] text-[#1B1B1B]/55">{subtitle}</div>
        ) : null}
      </div>
      <p className="mt-3 text-[11px] leading-[1.55] text-[#6B6B6B]">
        {description}
      </p>
    </button>
  );
}

function ConsultationCard({
  selected30,
  selected60,
  onSelect30,
  onSelect60,
}: {
  selected30: boolean;
  selected60: boolean;
  onSelect30: () => void;
  onSelect60: () => void;
}) {
  return (
    <div className="rounded-[8px] border border-black/10 bg-white px-5 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <div className="flex items-start justify-between gap-4">
        <div className="text-[14px] font-semibold text-[#1B1B1B]">
          Consultation
          <br />
          Session
        </div>
        <span
          className={`grid size-4 place-items-center rounded-[3px] border border-black/15 bg-white`}
          aria-hidden="true"
        />
      </div>

      <p className="mt-3 text-[11px] leading-[1.55] text-[#6B6B6B]">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="mt-4 grid gap-3">
        <ConsultOption
          active={selected30}
          left="₹199"
          right="for 30-Min Consultation"
          onClick={onSelect30}
        />
        <ConsultOption
          active={selected60}
          left="₹399"
          right="for 60-Min Consultation"
          onClick={onSelect60}
        />
      </div>
    </div>
  );
}

function ConsultOption({
  active,
  left,
  right,
  onClick,
}: {
  active: boolean;
  left: string;
  right: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-[6px] border bg-white px-4 py-3 text-left shadow-[0_10px_18px_rgba(0,0,0,0.06)] ${
        active ? "border-[#B55A17] ring-1 ring-[#B55A17]/25" : "border-black/10"
      }`}
    >
      <div className="font-[var(--font-display)] text-[20px] leading-none text-[#1B1B1B]">
        {left}
      </div>
      <div className="text-[10px] text-[#6B6B6B]">{right}</div>
    </button>
  );
}

function SummaryCard({
  items,
  subtotal,
  tax,
  total,
}: {
  items: { label: string; price: number }[];
  subtotal: number;
  tax: number;
  total: number;
}) {
  const selectedCount = items.length;
  return (
    <aside className="rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
        <div className="text-[12px] font-semibold text-[#1B1B1B]">
          Your Selected Plan
        </div>
        <div className="text-[10px] text-[#6B6B6B]">
          {selectedCount} items selected
        </div>
      </div>

      <div className="px-5 py-4">
        <div className="space-y-3">
          {items.map((i) => (
            <div key={i.label} className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] text-[#1B1B1B]">
                <span className="grid size-4 place-items-center rounded-full bg-[#B55A17]/10 text-[#B55A17]">
                  <CheckTiny />
                </span>
                <span>{i.label}</span>
              </div>
              <div className="text-[11px] font-medium text-[#1B1B1B]">
                ₹{i.price}
              </div>
            </div>
          ))}
        </div>

        <div className="my-4 h-px w-full bg-black/10" />

        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between text-[#1B1B1B]/80">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex items-center justify-between text-[#1B1B1B]/80">
            <span>Tax (18%)</span>
            <span>₹{tax}</span>
          </div>
        </div>

        <div className="my-4 h-px w-full bg-black/10" />

        <div className="flex items-end justify-between">
          <div className="text-[11px] text-[#1B1B1B]/80">Total Price</div>
          <div className="font-[var(--font-display)] text-[22px] leading-none text-[#1B1B1B]">
            ₹{total}
          </div>
        </div>

        <button className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-[4px] bg-[#B55A17] text-[12px] font-medium text-white shadow-[0_14px_28px_rgba(0,0,0,0.14)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B]">
          Generate Price
        </button>
      </div>
    </aside>
  );
}

function CheckSmall() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6L9 17l-5-5"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckTiny() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

