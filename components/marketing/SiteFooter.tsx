import { Container } from "@/components/ui/Container";

function FooterColTight({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="font-[var(--font-display)] text-[16px] text-white">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5 text-[12px] text-white/85">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="transition hover:text-white">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div className="bg-[url('/Group%20(1).png')] bg-repeat">
        <div className="bg-[linear-gradient(180deg,rgba(98,50,6,0.92)_0%,rgba(143,74,9,0.92)_45%,rgba(98,50,6,0.94)_100%)]">
          <Container className="py-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-[420px]">
                <div className="grid h-10 w-[132px] place-items-center rounded-[2px] bg-white/90">
                  <span className="font-[var(--font-display)] text-[14px] text-[#B55A17]">
                    SOUL ACADEMY
                  </span>
                </div>
                <p className="mt-4 text-[12px] leading-[1.65] text-white/85">
                  Personalized astrology guidance designed to bring clarity,
                  confidence, and direction to modern life decisions.
                </p>
              </div>

              <div className="flex items-center gap-3 lg:mt-1">
                {["ig", "fb", "wa", "yt"].map((t) => (
                  <a
                    key={t}
                    href="#"
                    aria-label={t}
                    className="grid size-10 place-items-center rounded-[6px] bg-black/20 ring-1 ring-white/10 transition hover:bg-black/25"
                  >
                    <span className="text-[12px] font-semibold text-white/90">
                      {t.toUpperCase()}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 h-px w-full bg-white/20" />

            <div className="mt-10 grid gap-10 lg:grid-cols-4">
              <FooterColTight
                title="Services"
                links={[
                  "Daily Direction",
                  "Astrology Reports",
                  "Book Consultation",
                  "Generate Kundli",
                  "Compatibility Matching",
                ]}
              />
              <FooterColTight
                title="Resources"
                links={[
                  "Insights Blog",
                  "Astrology Basics",
                  "Learning Center",
                  "FAQs",
                  "User Guides",
                ]}
              />
              <FooterColTight
                title="Legal"
                links={[
                  "Privacy Policy",
                  "Terms & Conditions",
                  "Refund Policy",
                  "Disclaimer",
                  "Cookie Policy",
                ]}
              />
              <div>
                <div className="font-[var(--font-display)] text-[16px] text-white">
                  Contact Us
                </div>
                <div className="mt-4 space-y-4 text-[12px] text-white/85">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-black/20 ring-1 ring-white/10">
                      <span className="text-[11px]">☎</span>
                    </span>
                    <div>
                      <div className="font-medium">Phone/WhatsApp:</div>
                      <div className="text-white/80">+91 98765 43210</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-black/20 ring-1 ring-white/10">
                      <span className="text-[11px]">✉</span>
                    </span>
                    <div>
                      <div className="font-medium">Email:</div>
                      <div className="text-white/80">support@astroguide.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 place-items-center rounded-full bg-black/20 ring-1 ring-white/10">
                      <span className="text-[11px]">⏱</span>
                    </span>
                    <div>
                      <div className="font-medium">Working Hours:</div>
                      <div className="text-white/80">
                        Monday – Saturday | 10:00 AM – 7:00 PM
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 h-px w-full bg-white/20" />

            <div className="mt-6 flex flex-col items-center justify-between gap-4 text-[12px] text-white/80 sm:flex-row">
              <div>© 2026 Soul Academy. All rights reserved.</div>
              <div className="flex items-center gap-3 text-white/70">
                <span>UPI</span>
                <span>VISA</span>
                <span>MC</span>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </footer>
  );
}

