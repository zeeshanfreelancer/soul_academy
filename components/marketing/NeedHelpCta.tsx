import { Container } from "@/components/ui/Container";

export function NeedHelpCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-[url('/image%2017%20%281%29.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.55)_100%)]" />
        <Container className="relative py-12 sm:py-14">
          <div className="mx-auto max-w-[860px] text-center text-white">
            <h2 className="font-[var(--font-display)] text-[30px] leading-[1.15] sm:text-[40px]">
              Need Help Choosing the Right Plan?
            </h2>
            <p className="mx-auto mt-4 max-w-[780px] text-[13px] leading-[1.75] text-white/85 sm:text-[14px]">
              Our support team is ready to guide you in selecting the best
              services based on your needs.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#B55A17] px-7 text-[12px] font-medium text-white shadow-[0_12px_26px_rgba(0,0,0,0.20)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B]"
              >
                Request a Callback
              </a>
              <a
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-[4px] border border-white/60 bg-transparent px-7 text-[12px] font-medium text-white shadow-[0_12px_26px_rgba(0,0,0,0.18)] transition-colors hover:bg-white/10 active:bg-white/15"
              >
                Chat With Support
              </a>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

