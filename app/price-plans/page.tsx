import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { PlanBuilder } from "@/components/marketing/PlanBuilder";
import { OffersDiscounts } from "@/components/marketing/OffersDiscounts";
import { NeedHelpCta } from "@/components/marketing/NeedHelpCta";
import { Container } from "@/components/ui/Container";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2039.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.32)_45%,rgba(0,0,0,0.12)_75%,rgba(0,0,0,0.35)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[46px]">
                Choose Your Guidance Plan
              </h1>
              <p className="mx-auto mt-4 max-w-[860px] text-[13px] leading-[1.7] text-white/85 sm:text-[14px]">
                Flexible plans designed to provide personalized astrology
                insights based on your needs. Select the service that fits your
                journey and receive structured guidance.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-[1120px] gap-6 lg:grid-cols-3">
            {[
              { name: "Starter Guidance", price: "199", cta: "Choose Starter" },
              { name: "Growth Guidance", price: "499", cta: "Choose Growth" },
              { name: "Premium Guidance", price: "699", cta: "Choose Premium" },
            ].map((p) => (
              <article
                key={p.name}
                className="overflow-hidden rounded-[16px] border-[6px] border-[#B55A17] bg-[#B55A17] shadow-[0_22px_60px_rgba(0,0,0,0.18)]"
              >
                <div className="bg-[linear-gradient(180deg,#FFF8EF_0%,#FFF0DA_100%)] px-6 pb-6 pt-6">
                  <div className="text-[14px] font-medium text-[#1B1B1B]">
                    {p.name}
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <div className="font-[var(--font-display)] text-[34px] leading-none text-[#1B1B1B]">
                      ₹{p.price}
                    </div>
                    <div className="pb-1 text-[11px] text-[#1B1B1B]/65">
                      /month
                    </div>
                  </div>
                  <p className="mt-4 text-[11px] leading-[1.6] text-[#1B1B1B]/70">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>
                </div>

                <div className="px-6 pb-6 pt-6 text-white">
                  <ul className="space-y-3 text-[11px]">
                    {[
                      "Advanced daily guidance",
                      "Opportunity & caution alerts",
                      "Monthly deep insights",
                      "Email + WhatsApp delivery",
                      "Priority support",
                    ].map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <span className="grid size-5 place-items-center rounded-full bg-white/15 ring-1 ring-white/25">
                          <CheckIcon />
                        </span>
                        <span className="text-white/90">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <button className="inline-flex h-9 w-full items-center justify-center rounded-[6px] bg-[#F6C28B] text-[12px] font-medium text-[#6B2A08] shadow-[0_14px_28px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#EFB877] active:bg-[#E6AB62]">
                      {p.cta}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <PlanBuilder />
      <OffersDiscounts />
      <NeedHelpCta />

      <SiteFooter />
    </main>
  );
}

function CheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-white"
    >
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

