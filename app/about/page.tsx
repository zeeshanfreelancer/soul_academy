import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { StartJourneyCta } from "@/components/marketing/StartJourneyCta";
import { Container } from "@/components/ui/Container";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2028.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.55)_0%,rgba(0,0,0,0.32)_45%,rgba(0,0,0,0.12)_75%,rgba(0,0,0,0.35)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[46px]">
                Guiding Lives With Clarity, Not Fear
              </h1>
              <p className="mx-auto mt-4 max-w-[900px] text-[13px] leading-[1.7] text-white/85 sm:text-[14px]">
                We believe astrology should empower people with understanding,
                not create confusion or anxiety.
                <br />
                Our goal is to provide meaningful insights that help individuals
                make confident and thoughtful life decisions.
              </p>

              <div className="mt-6 flex items-center justify-center gap-3 text-[12px] text-white/85 sm:mt-7 sm:gap-5 sm:text-[13px]">
                <span className="font-medium text-white/90">Trusted</span>
                <span className="text-white/45">•</span>
                <span className="font-medium text-white/90">Confidential</span>
                <span className="text-white/45">•</span>
                <span className="font-medium text-white/90">Insightful</span>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-[980px] text-center">
            <h2 className="font-[var(--font-display)] text-[30px] leading-[1.1] text-[#B55A17] sm:text-[40px]">
              Our Philosophy
            </h2>
            <p className="mx-auto mt-5 max-w-[920px] text-[13px] leading-[1.75] text-[#1B1B1B]/75 sm:text-[14px]">
              Astrology is not about predicting fixed outcomes it is about
              understanding possibilities and making informed choices.
              <br />
              We focus on delivering guidance that supports clarity, awareness,
              and responsible decision-making.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#FFFBF6] pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto grid max-w-[1120px] gap-6 lg:grid-cols-2">
            <InfoCard
              title="Our Mission"
              body="To make personalized astrology guidance accessible, structured, and meaningful for modern individuals seeking clarity in life decisions."
              art={<MissionArt />}
            />
            <InfoCard
              title="Our Vision"
              body="To become a trusted platform where astrology is used responsibly to support growth, awareness, and better decision-making."
              art={<VisionArt />}
            />
          </div>
        </Container>
      </section>

      <section className="bg-[linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_55%,#FFFBF6_100%)] pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto grid max-w-[1120px] overflow-hidden rounded-[14px] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.10)] lg:grid-cols-[520px_1fr]">
            <div className="min-h-[320px] bg-[url('/Rectangle%209082.png')] bg-cover bg-center bg-no-repeat sm:min-h-[360px] lg:min-h-[420px]" />

            <div className="px-6 py-8 sm:px-8 sm:py-10">
              <h2 className="font-[var(--font-display)] text-[30px] leading-[1.1] text-[#1B1B1B] sm:text-[38px]">
                Our Principles
              </h2>

              <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                <Principle
                  icon={<PrincipleAccuracyIcon />}
                  title="Accuracy & Responsibility"
                  body="We use structured calculation methods to ensure reliable results while maintaining responsible interpretation of insights."
                />
                <Principle
                  icon={<PrincipleHonestyIcon />}
                  title="Honesty & Transparency"
                  body="We communicate guidance clearly and avoid exaggerated claims or fear-based messaging."
                />
                <Principle
                  icon={<PrinciplePrivacyIcon />}
                  title="Privacy & Confidentiality"
                  body="All personal details and consultation data remain secure and protected at all times."
                />
                <Principle
                  icon={<PrincipleGrowthIcon />}
                  title="Growth-Oriented Guidance"
                  body="Our insights are designed to support positive change, awareness, and personal development."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2034.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.68)_0%,rgba(0,0,0,0.40)_50%,rgba(0,0,0,0.70)_100%)]" />
          <Container className="relative py-16 sm:py-20">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <h2 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[44px]">
                Our Expertise
              </h2>
              <p className="mx-auto mt-4 max-w-[920px] text-[13px] leading-[1.7] text-white/85 sm:text-[14px]">
                Our team combines traditional astrological knowledge with modern
                tools to deliver insights that are structured, meaningful, and
                easy to understand.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-[1120px] gap-8 text-center text-white sm:grid-cols-2 lg:grid-cols-4">
              <Stat value="10+" label="Years of Experience" />
              <Stat value="25,000+" label="Reports Delivered" />
              <Stat value="8,000+" label="Consultations Completed" />
              <Stat value="15,000+" label="Satisfied Users" />
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-center font-[var(--font-display)] text-[32px] leading-[1.1] text-[#1B1B1B] sm:text-[40px]">
              Core Trust Factors
            </h2>

            <div className="mt-10 overflow-hidden rounded-[14px] border border-[#B55A17]/35 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.10)]">
              <div className="grid min-h-[420px] lg:grid-cols-[520px_1fr]">
                <div className="grid grid-cols-5 border-b border-[#B55A17]/35 lg:border-b-0 lg:border-r lg:border-[#B55A17]/35">
                  {["Factor 1", "Factor 2", "Factor 3", "Factor 4", "Factor 5"].map(
                    (t, idx) => (
                      <div
                        key={t}
                        className={`relative flex min-h-[220px] items-end justify-center border-[#B55A17]/35 px-2 py-5 sm:min-h-[260px] lg:min-h-[420px] ${
                          idx !== 4 ? "border-r" : ""
                        }`}
                      >
                        <div className="absolute bottom-7 left-1/2 -translate-x-1/2">
                          <TrustMiniIcon />
                        </div>
                        <div className="[writing-mode:vertical-rl] rotate-180 text-[12px] font-medium text-[#B55A17]/80">
                          {t}
                        </div>
                      </div>
                    ),
                  )}
                </div>

                <div className="px-6 py-7 sm:px-8 sm:py-8">
                  <div className="text-[12px] font-medium text-[#1B1B1B]/55">
                    Factor 6
                  </div>
                  <div className="mt-2 font-[var(--font-display)] text-[30px] leading-[1.1] text-[#B55A17] sm:text-[34px]">
                    Reliable Support
                  </div>

                  <div className="mt-5 overflow-hidden rounded-[10px] bg-[#F5F0E8]">
                    <div className="h-[230px] w-full bg-[url('/Rectangle%209085.png')] bg-cover bg-center bg-no-repeat sm:h-[260px]" />
                    <div className="bg-white px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                      <p className="text-[12px] leading-[1.55] text-[#1B1B1B]/70">
                        Our support team is available to assist you with
                        questions, bookings, and technical concerns.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <div className="relative bg-[linear-gradient(180deg,#050505_0%,#06080B_55%,#050505_100%)]">
          <div className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:22px_22px]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_300px_at_50%_-10%,rgba(255,255,255,0.10),transparent_55%)]" />

          <div className="pointer-events-none absolute right-[-120px] top-[-90px] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(255,188,126,0.9),rgba(184,84,26,0.55)_45%,rgba(0,0,0,0)_72%)] blur-[1px] sm:right-[-90px] sm:top-[-120px] sm:h-[460px] sm:w-[460px]" />
          <div className="pointer-events-none absolute right-[-160px] top-[-120px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(0,0,0,0)_55%,rgba(0,0,0,0.55)_78%,rgba(0,0,0,0.82)_100%)] sm:right-[-120px] sm:top-[-160px] sm:h-[540px] sm:w-[540px]" />

          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <h2 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[44px]">
                Trusted by Thousands
              </h2>
            </div>

            <div className="mx-auto mt-10 grid max-w-[1120px] gap-8 text-center text-white/90 sm:grid-cols-2 lg:grid-cols-4">
              <TrustStat value="15,000+" label="Happy Users" />
              <TrustStat value="25,000+" label="Reports Delivered" />
              <TrustStat value="8,000+" label="Consultations Completed" />
              <TrustStat value="4.8" label="Average User Rating" suffix={<Star />} />
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-center font-[var(--font-display)] text-[32px] leading-[1.1] text-[#1B1B1B] sm:text-[40px]">
              Our Boundaries
            </h2>

            <div className="mx-auto mt-10 overflow-hidden rounded-[14px] border border-[#B55A17]/35 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.10)]">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-[280px] bg-[url('/Rectangle%209083.png')] bg-cover bg-center bg-no-repeat sm:min-h-[360px] lg:min-h-[420px]">
                  <div className="absolute bottom-0 left-0 right-0 border-t border-[#B55A17]/35 bg-white/95 px-5 py-4 backdrop-blur-[2px] sm:px-6 sm:py-5">
                    <div className="font-[var(--font-display)] text-[16px] text-[#B55A17]">
                      What We Provide
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[11px] leading-[1.6] text-[#1B1B1B]/70">
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Guidance based on structured analysis</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Clear interpretation of planetary patterns</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Practical recommendations for decision-making</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="relative min-h-[280px] bg-[url('/Rectangle%209084.png')] bg-cover bg-center bg-no-repeat sm:min-h-[360px] lg:min-h-[420px]">
                  <div className="absolute left-0 right-0 top-0 border-b border-[#B55A17]/35 bg-white/95 px-5 py-4 backdrop-blur-[2px] sm:px-6 sm:py-5">
                    <div className="font-[var(--font-display)] text-[16px] text-[#B55A17]">
                      What We Avoid
                    </div>
                    <ul className="mt-2 space-y-1.5 text-[11px] leading-[1.6] text-[#1B1B1B]/70">
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Fear-based predictions</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Guaranteed outcomes</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="pt-[2px] text-[#1B1B1B]/70">•</span>
                        <span>Misleading or exaggerated claims</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#FFFBF6] py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-[1120px]">
            <h2 className="text-center font-[var(--font-display)] text-[32px] leading-[1.1] text-[#1B1B1B] sm:text-[40px]">
              Testimonials
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {[
                { highlighted: false },
                { highlighted: true },
                { highlighted: false },
              ].map((t, idx) => (
                <TestimonialCard key={idx} highlighted={t.highlighted} />
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <DiamondArrow direction="left" />
              <DiamondArrow direction="right" />
            </div>
          </div>
        </Container>
      </section>

      <StartJourneyCta />

      <SiteFooter />
    </main>
  );
}

function InfoCard({
  title,
  body,
  art,
}: {
  title: string;
  body: string;
  art: React.ReactNode;
}) {
  return (
    <article className="relative overflow-hidden rounded-[12px] bg-[#B55A17] shadow-[0_22px_60px_rgba(0,0,0,0.16)]">
      <div className="grid gap-4 px-6 py-6 sm:px-7 sm:py-7 md:grid-cols-[1fr_220px] md:items-center">
        <div className="min-w-0">
          <h3 className="font-[var(--font-display)] text-[26px] leading-[1.1] text-white sm:text-[28px]">
            {title}
          </h3>
          <p className="mt-3 max-w-[520px] text-[11px] leading-[1.6] text-white/85 sm:text-[12px]">
            {body}
          </p>
        </div>
        <div className="pointer-events-none relative ml-auto h-[120px] w-[210px] md:h-[132px] md:w-[220px]">
          {art}
        </div>
      </div>
    </article>
  );
}

function MissionArt() {
  return (
    <svg
      viewBox="0 0 260 160"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mv_bg_1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A4A" />
          <stop offset="1" stopColor="#1B2E7A" />
        </linearGradient>
      </defs>

      <circle cx="165" cy="78" r="56" fill="url(#mv_bg_1)" opacity="0.92" />
      <circle cx="165" cy="78" r="48" fill="none" stroke="#FFFFFF" opacity="0.22" />
      <circle cx="165" cy="78" r="34" fill="none" stroke="#FFFFFF" opacity="0.18" />

      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const x1 = 165 + Math.cos(a) * 40;
        const y1 = 78 + Math.sin(a) * 40;
        const x2 = 165 + Math.cos(a) * 48;
        const y2 = 78 + Math.sin(a) * 48;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#FFFFFF"
            strokeOpacity="0.24"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}

      <path
        d="M54 124c16-18 40-26 66-22 19 3 34 12 43 25"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="10"
        strokeLinecap="round"
      />

      <circle cx="130" cy="78" r="8" fill="#FFFFFF" opacity="0.9" />
      <path
        d="M126 94c6 3 12 3 18 0"
        stroke="#FFFFFF"
        strokeOpacity="0.8"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <path
        d="M101 122c7-14 17-24 31-30"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <path
        d="M203 116c9-4 16-10 22-18"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="224" cy="98" r="5" fill="#F6C28B" opacity="0.95" />
    </svg>
  );
}

function VisionArt() {
  return (
    <svg
      viewBox="0 0 260 160"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mv_bg_2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B1A4A" />
          <stop offset="1" stopColor="#1B2E7A" />
        </linearGradient>
      </defs>

      <circle cx="168" cy="76" r="56" fill="url(#mv_bg_2)" opacity="0.92" />
      <circle cx="168" cy="76" r="48" fill="none" stroke="#FFFFFF" opacity="0.22" />

      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const x = 168 + Math.cos(a) * 42;
        const y = 76 + Math.sin(a) * 42;
        return (
          <circle key={i} cx={x} cy={y} r="2.6" fill="#FFFFFF" opacity="0.28" />
        );
      })}

      <circle cx="168" cy="76" r="18" fill="#FFFFFF" opacity="0.92" />
      <path
        d="M168 60l4 10h10l-8 6 3 10-9-6-9 6 3-10-8-6h10l4-10z"
        fill="#F6C28B"
        opacity="0.95"
      />

      <path
        d="M56 128c14-16 30-24 49-24 19 0 35 8 49 24"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="10"
        strokeLinecap="round"
      />

      <path
        d="M205 112c-6 12-15 19-28 22"
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="177" cy="134" r="5" fill="#F6C28B" opacity="0.95" />
    </svg>
  );
}

function Principle({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="max-w-[360px]">
      <div className="text-[#1B1B1B]">{icon}</div>
      <div className="mt-3 font-[var(--font-display)] text-[18px] leading-[1.15] text-[#B55A17]">
        {title}
      </div>
      <p className="mt-2 text-[11px] leading-[1.6] text-[#1B1B1B]/70">
        {body}
      </p>
    </div>
  );
}

function PrincipleAccuracyIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="2" />
      <path
        d="M24 6v6M24 36v6M6 24h6M36 24h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 24l3 3 6-7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="24"
        cy="24"
        r="20"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
    </svg>
  );
}

function PrincipleHonestyIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M24 5l14 7v10c0 10-6 18-14 21C16 40 10 32 10 22V12l14-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19 23l3 3 7-8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 9l-3-3M32 9l3-3"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrinciplePrivacyIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M14 22v-5a10 10 0 0 1 20 0v5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="22"
        width="24"
        height="18"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M24 30v5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M9 40h30"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PrincipleGrowthIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 36V12"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M10 36h28"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 30l8-8 6 6 10-14"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 14h6v6"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-[var(--font-display)] text-[26px] leading-none sm:text-[28px]">
        {value}
      </div>
      <div className="mt-2 text-[10px] text-white/75">{label}</div>
    </div>
  );
}

function TrustMiniIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-[#1B1B1B]"
    >
      <path
        d="M24 7l14 7v9c0 9-6 16-14 19-8-3-14-10-14-19v-9l14-7z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M19 23l3 3 7-8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M10 11c1.6 0 3.3 1.4 3.3 3.3S11.6 18 10 18"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrustStat({
  value,
  label,
  suffix,
}: {
  value: string;
  label: string;
  suffix?: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-end justify-center gap-1.5">
        <div className="font-[var(--font-display)] text-[26px] leading-none text-[#B55A17] sm:text-[28px]">
          {value}
        </div>
        {suffix ? <div className="pb-[2px] text-[#B55A17]">{suffix}</div> : null}
      </div>
      <div className="mt-2 text-[10px] text-white/70">{label}</div>
    </div>
  );
}

function Star() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 17.3l-5.8 3.3 1.6-6.6L2 9.6l6.8-.6L12 2.8l3.2 6.2 6.8.6-5.8 4.4 1.6 6.6L12 17.3z" />
    </svg>
  );
}

function TestimonialCard({ highlighted }: { highlighted: boolean }) {
  return (
    <article
      className={`relative rounded-[10px] border bg-white px-8 pb-8 pt-8 text-center shadow-[0_16px_34px_rgba(0,0,0,0.06)] ${
        highlighted ? "border-[#E7C35B]" : "border-black/10"
      }`}
    >
      <div className="text-[42px] leading-none text-[#1B1B1B]/80">“</div>
      <p className="mx-auto mt-2 max-w-[260px] text-[11px] leading-[1.65] text-[#1B1B1B]/70">
        I came to consultation, because I was puzzled with current life
        situation and Alice gave me clear ways to develop, and a plan of how to
        move ahead to avoid further problems. Some things she said became a
        much-needed insight for me.
      </p>

      <div className="mt-6 flex justify-center">
        <div className="relative">
          <div className="size-[58px] overflow-hidden rounded-full border border-white shadow-[0_12px_26px_rgba(0,0,0,0.18)]">
            <div className="h-full w-full bg-[url('/Ellipse%201%20%281%29.png')] bg-cover bg-center bg-no-repeat" />
          </div>
        </div>
      </div>

      <div className="mt-4 text-[12px] font-semibold text-[#1B1B1B]">
        Priya Sharma
      </div>
      <div className="mt-1 text-[10px] text-[#1B1B1B]/55">Mumbai</div>
    </article>
  );
}

function DiamondArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous" : "Next"}
      className="grid size-11 place-items-center bg-[#F6C28B] shadow-[0_14px_28px_rgba(0,0,0,0.10)] transition-colors hover:bg-[#EFB877] active:bg-[#E6AB62]"
      style={{ transform: "rotate(45deg)" }}
    >
      <span style={{ transform: "rotate(-45deg)" }} className="text-[#6B2A08]">
        {direction === "left" ? <ArrowLeft /> : <ArrowRight />}
      </span>
    </button>
  );
}

function ArrowLeft() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

