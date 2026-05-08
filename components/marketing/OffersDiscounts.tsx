"use client";

import { Container } from "@/components/ui/Container";
import { useMemo, useState } from "react";

type Offer = {
  tag: string;
  title: string;
  description: string;
  startingAt: string;
};

const OFFERS: Offer[] = [
  {
    tag: "FESTIVE OFFER",
    title: "30–60% OFF",
    description:
      "Special festive offer available for selected services and reports.",
    startingAt: "₹450",
  },
  {
    tag: "FESTIVE OFFER",
    title: "30–60% OFF",
    description:
      "Special festive offer available for selected services and reports.",
    startingAt: "₹450",
  },
  {
    tag: "FESTIVE OFFER",
    title: "30–60% OFF",
    description:
      "Special festive offer available for selected services and reports.",
    startingAt: "₹450",
  },
];

export function OffersDiscounts() {
  const [coupon, setCoupon] = useState("");

  const isApplyEnabled = useMemo(() => coupon.trim().length > 0, [coupon]);

  return (
    <section className="bg-[#FFFBF6] pb-16 sm:pb-20">
      <Container>
        <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
          Apply Offers &amp; Special Discounts
        </h2>
        <p className="mx-auto mt-3 max-w-[780px] text-center text-[13px] leading-[1.7] text-[#1B1B1B]/70 sm:text-[14px]">
          Choose from available promotional offers to reduce your total price.
        </p>

        <div className="mx-auto mt-10 grid max-w-[1120px] gap-6 md:grid-cols-2 lg:grid-cols-4">
          {OFFERS.map((o, idx) => (
            <OfferCard key={idx} offer={o} />
          ))}
          <CouponCard
            coupon={coupon}
            setCoupon={setCoupon}
            isApplyEnabled={isApplyEnabled}
          />
        </div>
      </Container>
    </section>
  );
}

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="rounded-[8px] border border-black/10 bg-white px-5 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <div className="inline-flex rounded-full bg-[#D9F7D8] px-3 py-1 text-[10px] font-semibold tracking-wide text-[#2E8B2E]">
        {offer.tag}
      </div>

      <div className="mt-4 font-[var(--font-display)] text-[26px] leading-[1.05] text-[#1B1B1B]">
        {offer.title}
      </div>

      <p className="mt-2 text-[11px] leading-[1.55] text-[#6B6B6B]">
        {offer.description}
      </p>

      <div className="mt-3 text-[11px] text-[#1B1B1B]">
        Starting <span className="font-medium">{offer.startingAt}</span>
      </div>

      <button className="mt-4 inline-flex h-9 w-full items-center justify-center rounded-[4px] border border-[#B55A17]/55 bg-white text-[12px] font-medium text-[#1B1B1B] shadow-[0_12px_22px_rgba(0,0,0,0.06)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE9D3]">
        Apply Offer
      </button>
    </article>
  );
}

function CouponCard({
  coupon,
  setCoupon,
  isApplyEnabled,
}: {
  coupon: string;
  setCoupon: (v: string) => void;
  isApplyEnabled: boolean;
}) {
  return (
    <article className="rounded-[8px] border border-black/10 bg-white px-5 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
      <div className="text-[14px] font-semibold text-[#1B1B1B]">
        Have a Coupon Code?
      </div>

      <div className="mt-4 flex h-9 w-full overflow-hidden rounded-[4px] border border-black/10 bg-white">
        <input
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          placeholder="Enter coupon code"
          className="h-full w-full bg-transparent px-3 text-[11px] text-[#1B1B1B] placeholder:text-[#6B6B6B]/70 focus:outline-none"
        />
        <button
          type="button"
          disabled={!isApplyEnabled}
          className={`h-full px-4 text-[11px] font-medium transition-colors ${
            isApplyEnabled
              ? "bg-[#B55A17] text-white hover:bg-[#A65012] active:bg-[#8E430B]"
              : "bg-[#B55A17]/35 text-white/80 cursor-not-allowed"
          }`}
        >
          Apply
        </button>
      </div>

      <p className="mt-4 text-[11px] leading-[1.55] text-[#6B6B6B]">
        Only one coupon can be applied at selected time
      </p>
    </article>
  );
}

