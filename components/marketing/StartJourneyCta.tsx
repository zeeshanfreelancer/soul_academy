import { Container } from "@/components/ui/Container";

export function StartJourneyCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-[url('/image%2017.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.55)_100%)]" />
        <Container className="relative py-14 sm:py-16">
          <div className="mx-auto max-w-[820px] text-center text-white">
            <h2 className="font-[var(--font-display)] text-[30px] leading-[1.15] sm:text-[40px]">
              Start Your Journey Toward Clarity Today
            </h2>
            <p className="mx-auto mt-4 max-w-[760px] text-[13px] leading-[1.75] text-white/85 sm:text-[14px]">
              Receive personalized astrology insights designed to guide your
              decisions with confidence. Take the first step toward
              understanding your life path and future opportunities.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#B55A17] px-7 text-[12px] font-medium text-white shadow-[0_12px_26px_rgba(0,0,0,0.20)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B]"
              >
                Generate Your Kundli
              </a>
              <a
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-white/60 bg-transparent px-7 text-[12px] font-medium text-white shadow-[0_12px_26px_rgba(0,0,0,0.18)] transition-colors hover:bg-white/10 active:bg-white/15"
              >
                Explore Reports
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

