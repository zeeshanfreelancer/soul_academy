import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Image from "next/image";
import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { StartJourneyCta } from "@/components/marketing/StartJourneyCta";

const zodiac = [
  {
    name: "Aries",
    range: "Mar 21 - Apr 19",
    glyph: "♈",
    image: "/zodiac%20sign/Frame%2023.png",
    imageMode: "aries",
  },
  {
    name: "Taurus",
    range: "Apr 20 - May 20",
    glyph: "♉",
    image: "/zodiac%20sign/Group%2012.png",
  },
  {
    name: "Gemini",
    range: "May 21 - Jun 20",
    glyph: "♊",
    image: "/zodiac%20sign/Group%204.png",
  },
  {
    name: "Cancer",
    range: "Jun 21 - Jul 22",
    glyph: "♋",
    image: "/zodiac%20sign/Group%205.png",
  },
  {
    name: "Leo",
    range: "Jul 23 - Aug 22",
    glyph: "♌",
    image: "/zodiac%20sign/Group%2010.png",
  },
  {
    name: "Virgo",
    range: "Aug 23 - Sep 22",
    glyph: "♍",
    image: "/zodiac%20sign/Group%209.png",
  },
  {
    name: "Libra",
    range: "Sep 23 - Oct 22",
    glyph: "♎",
    image: "/zodiac%20sign/Group%208.png",
  },
  {
    name: "Scorpio",
    range: "Oct 23 - Nov 21",
    glyph: "♏",
    image: "/zodiac%20sign/Group%206.png",
  },
  {
    name: "Sagittarius",
    range: "Nov 22 - Dec 21",
    glyph: "♐",
  },
  {
    name: "Capricorn",
    range: "Dec 22 - Jan 19",
    glyph: "♑",
    image: "/zodiac%20sign/Group%2011.png",
  },
  {
    name: "Aquarius",
    range: "Jan 20 - Feb 18",
    glyph: "♒",
    image: "/zodiac%20sign/Group%2013%20(1).png",
  },
  {
    name: "Pisces",
    range: "Feb 19 - Mar 20",
    glyph: "♓",
    image: "/zodiac%20sign/Group%2013%20(2).png",
  },
];

const services = [
  { title: "Kundali Matching", desc: "Match horoscopes with detailed compatibility insights." },
  { title: "Kundali Reports", desc: "Personalized reports with strengths, challenges, and guidance." },
  { title: "Dosha Analysis", desc: "Identify key doshas and remedies for harmony." },
  { title: "Consultation", desc: "Talk to experts for clarity and next steps." },
];

const steps = [
  { title: "Share Details", desc: "Enter birth details securely in the form." },
  { title: "We Analyze", desc: "We generate charts and interpret the results." },
  { title: "Get Guidance", desc: "Receive actionable insights and remedies." },
];

const posts = [
  { title: "Understanding Kundali Matching", meta: "5 min read" },
  { title: "How Doshas Affect Relationships", meta: "6 min read" },
  { title: "Plan Your Year with Kundali", meta: "4 min read" },
  { title: "Astrology Basics: Zodiac & Charts", meta: "7 min read" },
];

function Icon({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className="grid size-10 place-items-center rounded-2xl bg-[#FFF7ED] text-[#B55A17]"
      title={label}
    >
      {children}
    </div>
  );
}

export function HomePage() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <div className="relative overflow-hidden">
        <Hero />
      </div>

      <QuoteStrip />

      <TrustBar />

      <section className="bg-[radial-gradient(900px_420px_at_50%_20%,rgba(243,180,74,0.18),transparent_70%),linear-gradient(180deg,#FFFBF6_0%,#FFF8EF_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Choose Your Zodiac Sign
          </h2>

          <div className="mx-auto mt-12 flex max-w-[920px] flex-wrap justify-center gap-x-10 gap-y-12">
            {zodiac.map((z, idx) => {
              const isSelected = idx === 0;
              const tone =
                z.name === "Aries"
                  ? "#C97A2A"
                  : z.name === "Taurus"
                    ? "#4FAE6F"
                    : z.name === "Gemini"
                      ? "#A3B02A"
                      : z.name === "Cancer"
                        ? "#B9B9B9"
                        : z.name === "Virgo"
                          ? "#CDBB8C"
                          : z.name === "Libra"
                            ? "#B0A477"
                            : z.name === "Scorpio"
                              ? "#D46A7F"
                              : z.name === "Sagittarius"
                                ? "#7A7A7A"
                                : z.name === "Capricorn"
                                  ? "#B58AC7"
                                  : z.name === "Aquarius"
                                    ? "#B8B8B8"
                                    : "#4E6BD8";

              return (
                <button
                  key={z.name}
                  className={`w-[170px] rounded-[10px] px-5 py-5 text-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/30 ${
                    isSelected ? "bg-[#F4D6A8]" : "bg-transparent hover:bg-black/[0.03]"
                  }`}
                >
                  <div
                    className="mx-auto grid size-[64px] place-items-center rounded-full"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.10)",
                      color: tone,
                    }}
                  >
                    <div
                      className="relative grid size-[52px] place-items-center overflow-hidden rounded-full"
                      style={{
                        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.10)",
                      }}
                    >
                      {z.image ? (
                        <Image
                          src={z.image}
                          alt={z.name}
                          fill
                          sizes="52px"
                          className={
                            z.imageMode === "aries"
                              ? "object-cover object-[center_top] scale-[1.55]"
                              : "object-cover"
                          }
                        />
                      ) : (
                        <span className="text-[22px]" aria-hidden="true">
                          {z.glyph}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 text-[13px] font-medium text-[#1B1B1B]">
                    {z.name}
                  </div>
                  <div className="mt-1 text-[11px] text-[#6B6B6B]">
                    {z.range}
                  </div>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <WhenLifeFeelsUncertain />

      <section className="bg-[#FFF4E6] py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="What is Dosha Undertaking"
            subtitle="Understand key factors that influence compatibility and long‑term balance."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Mangal Dosha", d: "Assess Mars influence and its remedies." },
              { t: "Nadi Dosha", d: "Evaluate health and lineage compatibility." },
              { t: "Bhakoot Dosha", d: "Analyze emotional and financial harmony." },
              { t: "Gana Dosha", d: "Personality alignment and temperament." },
            ].map((c) => (
              <div
                key={c.t}
                className="rounded-[22px] border border-black/5 bg-white p-6 shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
              >
                <Icon label={c.t}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2l2.4 6.3 6.6.4-5.2 4.1 1.8 6.4L12 15.9 6.4 19.2l1.8-6.4L3 8.7l6.6-.4L12 2z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Icon>
                <h3 className="mt-4 font-[var(--font-display)] text-[18px]">
                  {c.t}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#5B5B5B]">
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(1200px_520px_at_50%_0%,rgba(243,180,74,0.18),transparent_62%),linear-gradient(180deg,#FFFBF6_0%,#FFF8EF_100%)] py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <h2 className="font-[var(--font-display)] text-[40px] leading-[1.05] text-[#1B1B1B] sm:text-[46px]">
                Generate Your Kundli
              </h2>
              <div className="relative mt-6 w-full max-w-[520px]">
                <Image
                  src="/OBJECTS.png"
                  alt=""
                  width={640}
                  height={560}
                  priority={false}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>

            <div className="rounded-[10px] border border-black/10 bg-[#FBF4E8] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)] sm:p-7">
              <form className="space-y-4" action="#">
                <Input label="Full Name" placeholder="Enter your full name" />
                <Input
                  label="Contact Number (Optional)"
                  placeholder="Enter WhatsApp number"
                />
                <Input label="Email" placeholder="Enter email address" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Place of Birth"
                    placeholder="Enter birth place"
                    rightIcon="pin"
                  />
                  <Input
                    label="Date of Birth"
                    placeholder="Enter date of birth"
                    rightIcon="cal"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Time of Birth"
                    placeholder="Enter birth time"
                    rightIcon="clock"
                  />
                  <Select label="Gender" placeholder="Select gender" />
                </div>

                <Select
                  label="Concern Area Dropdown"
                  placeholder="Select concern type"
                />

                <Input
                  label="Add More Details (Optional)"
                  placeholder="Add here"
                  rightIcon="plus"
                />

                <button
                  type="submit"
                  className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-[#B55A17] text-[13px] font-medium text-white shadow-[0_12px_26px_rgba(181,90,23,0.22)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/40"
                >
                  Generate Kundli
                </button>
              </form>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Our Services
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1080px] gap-5 lg:grid-cols-3">
            <article className="relative overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
              <div className="absolute inset-0 bg-[radial-gradient(600px_260px_at_50%_40%,rgba(0,0,0,0.06),transparent_60%),linear-gradient(90deg,#F3F3F3_0%,#EDEDED_50%,#F7F7F7_100%)]" />
              <div className="absolute inset-0 opacity-55 [mask-image:radial-gradient(320px_200px_at_35%_55%,black,transparent)]">
                <div className="h-full w-full bg-[radial-gradient(90px_60px_at_20%_60%,rgba(255,255,255,0.9),transparent_65%),radial-gradient(180px_120px_at_55%_40%,rgba(255,255,255,0.8),transparent_68%),radial-gradient(220px_120px_at_80%_60%,rgba(255,255,255,0.75),transparent_70%)]" />
              </div>
              <div className="relative px-7 py-9 text-center">
                <div className="mx-auto grid size-10 place-items-center rounded-full bg-white shadow-[0_10px_22px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2l1.3 4.8L18 8l-4.7 1.2L12 14l-1.3-4.8L6 8l4.7-1.2L12 2z"
                      fill="#6B6B6B"
                      opacity="0.9"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-[13px] font-semibold text-[#1B1B1B]">
                  Daily Direction
                </h3>
                <p className="mx-auto mt-2 max-w-[280px] text-[11px] leading-[1.6] text-[#6B6B6B]">
                  Receive personalized daily insights to guide your actions and decisions with clarity.
                </p>
                <button className="mt-5 inline-flex h-9 items-center justify-center rounded-[4px] bg-[#F3B44A] px-6 text-[12px] font-medium text-[#1B1B1B] shadow-[0_10px_20px_rgba(0,0,0,0.10)] transition-colors hover:bg-[#EBAA38] active:bg-[#D9972C]">
                  Generate Kundli
                </button>
              </div>
            </article>

            <article className="rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
              <div className="px-7 py-9 text-center">
                <div className="mx-auto grid size-10 place-items-center rounded-full bg-white shadow-[0_10px_22px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 3h10v18H7V3z"
                      stroke="#6B6B6B"
                      strokeWidth="1.8"
                      opacity="0.8"
                    />
                    <path
                      d="M9 7h6M9 11h6M9 15h4"
                      stroke="#6B6B6B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-[13px] font-semibold text-[#1B1B1B]">
                  Detailed Reports
                </h3>
                <p className="mx-auto mt-2 max-w-[290px] text-[11px] leading-[1.6] text-[#6B6B6B]">
                  Get in-depth astrology reports that reveal patterns, strengths, and life opportunities.
                </p>
              </div>
            </article>

            <article className="rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
              <div className="px-7 py-9 text-center">
                <div className="mx-auto grid size-10 place-items-center rounded-full bg-white shadow-[0_10px_22px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 21V7h10v14"
                      stroke="#6B6B6B"
                      strokeWidth="1.8"
                      opacity="0.8"
                    />
                    <path
                      d="M9.5 11h5M9.5 14h5"
                      stroke="#6B6B6B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                    <path
                      d="M9 7a3 3 0 0 1 6 0"
                      stroke="#6B6B6B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.8"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-[13px] font-semibold text-[#1B1B1B]">
                  Consultation
                </h3>
                <p className="mx-auto mt-2 max-w-[290px] text-[11px] leading-[1.6] text-[#6B6B6B]">
                  Speak directly with an expert astrologer for personalized one-on-one guidance.
                </p>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <FeaturedAstrologyReports />

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(90deg,#F7E2D2_0%,#FFFBF6_45%,#EEF7D9_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            How Our Guidance Works
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1100px] gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "Step 01", title: "Enter Birth Details", src: "/Rectangle%201.png" },
              { step: "Step 02", title: "Generate Chart", src: "/Rectangle%201%20(1).png" },
              { step: "Step 03", title: "Get Guidance", src: "/Rectangle%201%20(2).png" },
              { step: "Step 04", title: "Take Action", src: "/Rectangle%201%20(3).png" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="mx-auto grid size-[84px] place-items-center rounded-full bg-white/70 shadow-[0_18px_38px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
                  <div className="relative size-[72px] overflow-hidden rounded-full">
                    <Image
                      src={s.src}
                      alt=""
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="mt-5 text-[11px] font-medium text-[#B55A17]">
                  {s.step}
                </div>
                <div className="mx-auto mt-2 h-[2px] w-[78px] rounded-full bg-[#F3B44A]" />
                <div className="mt-3 text-[12px] font-medium text-[#1B1B1B]">
                  {s.title}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Testimonials
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1040px] gap-6 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, idx) => (
              <article
                key={idx}
                className={`rounded-[6px] border border-black/10 bg-white px-7 py-8 text-center shadow-[0_14px_30px_rgba(0,0,0,0.08)] ${
                  idx === 1 ? "border-[#D7C58B]" : ""
                }`}
              >
                <div className="text-[42px] leading-none text-[#1B1B1B]">“</div>
                <p className="mx-auto mt-2 max-w-[270px] text-[11px] leading-[1.7] text-[#6B6B6B]">
                  I came to consultation, because I was puzzled with current life
                  situation and Alice gave me clear ways to develop, and a plan
                  of how to move ahead to avoid further problems. Some things she
                  said became a much-needed insight for me.
                </p>

                <div className="mt-6 flex flex-col items-center">
                  <div className="relative size-12 overflow-hidden rounded-full ring-1 ring-black/10">
                    <Image
                      src="/Ellipse%201.png"
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 text-[11px] font-semibold text-[#1B1B1B]">
                    Priya Sharma
                  </div>
                  <div className="mt-1 text-[10px] text-[#6B6B6B]">Mumbai</div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              aria-label="Previous testimonial"
              className="grid size-10 rotate-45 place-items-center bg-[#F3B44A] shadow-[0_14px_28px_rgba(0,0,0,0.10)] transition-colors hover:bg-[#EBAA38] active:bg-[#D9972C]"
            >
              <span className="-rotate-45 text-[16px] text-[#1B1B1B]">←</span>
            </button>
            <button
              aria-label="Next testimonial"
              className="grid size-10 rotate-45 place-items-center bg-[#F3B44A] shadow-[0_14px_28px_rgba(0,0,0,0.10)] transition-colors hover:bg-[#EBAA38] active:bg-[#D9972C]"
            >
              <span className="-rotate-45 text-[16px] text-[#1B1B1B]">→</span>
            </button>
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Latest Insights &amp; Astrology Guidance
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1120px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Understanding Your Birth Chart Basics",
                img: "/Rectangle%201%20(4).png",
              },
              {
                title: "How Planetary Movements Affect Relationships",
                img: "/Rectangle%201%20(5).png",
              },
              {
                title: "Career Decisions and Astrology Timing",
                img: "/Rectangle%201%20(6).png",
              },
              {
                title: "Financial Planning Through Astrology Insights",
                img: "/Rectangle%201%20(7).png",
              },
            ].map((p) => (
              <article
                key={p.title}
                className="overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="relative h-[118px] w-full">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-5 pb-5 pt-4">
                  <h3 className="text-[12px] font-semibold leading-[1.25] text-[#1B1B1B]">
                    {p.title}
                  </h3>
                  <div className="mt-2 text-[10px] text-[#6B6B6B]">
                    Beginner Guide • 5 min read
                  </div>
                  <p className="mt-3 text-[10px] leading-[1.55] text-[#6B6B6B]">
                    Learn how your birth chart works and what planetary
                    positions reveal about your personality and life direction.
                  </p>
                  <a
                    href="#"
                    className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium text-[#B55A17]"
                  >
                    Read Article <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[4px] border border-[#B55A17] bg-transparent px-7 text-[12px] font-medium text-[#1B1B1B] shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE8CF]"
            >
              Read More Articles <span aria-hidden="true">→</span>
            </a>
          </div>
        </Container>
      </section>

      <StartJourneyCta />

      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="bg-[url('/image%2027.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.18)_44%,rgba(0,0,0,0.00)_70%)]" />
        <Container className="relative">
          <div className="flex min-h-[420px] items-center py-12 sm:min-h-[520px] sm:py-16 lg:min-h-[560px]">
            <div className="max-w-[560px] text-white">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[46px] lg:text-[56px]">
                Accurate Kundali Matching &amp; Detailed Kundali Reports
              </h1>
              <p className="mt-4 text-[14px] leading-[1.75] text-white/85 sm:text-[16px]">
                Discover compatibility, marriage insights, and life predictions
                with our advanced Kundali matching system.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-[4px] bg-[#EACDB1] px-5 text-[13px] font-medium text-[#6B2A08] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#E3C2A3] active:bg-[#D7B28F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  Start Your Guidance
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#"
                  className="inline-flex h-10 items-center justify-center rounded-[4px] border border-white/65 bg-transparent px-5 text-[13px] font-medium text-white shadow-[0_10px_24px_rgba(0,0,0,0.12)] transition-colors hover:bg-white/10 active:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

function QuoteStrip() {
  return (
    <section className="bg-[#FBFBF9] py-10 sm:py-12">
      <Container>
        <div className="mx-auto max-w-[980px] text-center">
          <div className="text-[11px] font-medium tracking-[0.06em] text-[#8B8B8B]">
            As the God himself says
          </div>
          <div className="mt-4 font-[var(--font-display)] text-[15px] leading-[1.5] text-[#C97A2A] sm:text-[16px]">
            कर्मण्येवाधिकारस्ते मा फलेषु कदाचन | मा कर्मफलहेतुर्भूर्मा ते
            संगोऽस्त्वकर्मणि ||
          </div>
          <p className="mx-auto mt-4 max-w-[900px] text-[12px] leading-[1.7] text-[#2B2B2B]/80 sm:text-[13px]">
            “You have a right to perform your prescribed duties, but you are not
            entitled to the fruits of your actions. Never consider yourself to
            be the cause of the results of your activities, nor be attached to
            inaction.”
          </p>
        </div>
      </Container>
    </section>
  );
}

function WhenLifeFeelsUncertain() {
  const items = [
    {
      title: "Career Confusion",
      desc: "Struggling to choose the right career path or make confident professional decisions.",
      src: "/Group.png",
      w: 210,
      h: 170,
    },
    {
      title: "Relationship Struggles",
      desc: "Facing misunderstandings or uncertainty in personal or romantic relationships.",
      src: "/Frame%203835.png",
      w: 240,
      h: 170,
    },
    {
      title: "Financial Stress",
      desc: "Feeling unsure about money decisions, investments, or financial stability.",
      src: "/Frame%203835%20(1).png",
      w: 240,
      h: 170,
    },
    {
      title: "Emotional Pressure",
      desc: "Experiencing stress, anxiety, or lack of clarity about life choices.",
      src: "/Frame%203835%20(2).png",
      w: 240,
      h: 170,
    },
  ];

  return (
    <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
      <Container>
        <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
          When Life Feels Uncertain
        </h2>

        <div className="mx-auto mt-10 grid max-w-[1080px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <article
              key={i.title}
              className="rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
            >
              <div className="px-6 pt-7">
                <div className="relative mx-auto h-[118px] w-[170px]">
                  <Image
                    src={i.src}
                    alt=""
                    fill
                    sizes="170px"
                    className="object-contain"
                    priority={false}
                  />
                </div>
              </div>
              <div className="px-6 pb-6 pt-4">
                <h3 className="text-[13px] font-semibold text-[#1B1B1B]">
                  {i.title}
                </h3>
                <p className="mt-2 text-[11px] leading-[1.6] text-[#6B6B6B]">
                  {i.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedAstrologyReports() {
  const reports = [
    {
      title: "Life Blueprint Report",
      desc: "A comprehensive analysis of your personality, strengths, life patterns, and major turning points. Understand your purpose and long‑term life direction with structured insights.",
      src: "/image%2012.png",
    },
    {
      title: "Basic Kundli Report",
      desc: "A comprehensive analysis of your personality, strengths, life patterns, and major turning points. Understand your purpose and long‑term life direction with structured insights.",
      src: "/image%2013.png",
    },
    {
      title: "Compatibility Report",
      desc: "A comprehensive analysis of your personality, strengths, life patterns, and major turning points. Understand your purpose and long‑term life direction with structured insights.",
      src: "/image%2014.png",
    },
    {
      title: "Sade Sati Report",
      desc: "Understand the phases of Sade Sati and how they may influence your personal and professional life. Receive practical guidance to navigate challenges and maximize growth opportunities.",
      src: "/image%2015.png",
    },
  ];

  return (
    <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
      <Container>
        <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
          Featured Astrology Reports
        </h2>

        <div className="mx-auto mt-10 max-w-[1120px] overflow-hidden rounded-[12px] border border-[#D7C58B] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
          <div className="grid lg:grid-cols-4">
            {reports.map((r, idx) => (
              <article
                key={r.title}
                className={`px-7 py-9 text-center ${
                  idx !== 0 ? "border-t border-[#E9DDB9] lg:border-l lg:border-t-0" : ""
                }`}
              >
                <div className="mx-auto grid w-[160px] place-items-center">
                  <div className="relative h-[210px] w-[160px] rounded-[999px] border border-dashed border-[#D7C58B] bg-white p-[10px]">
                    <div className="relative h-full w-full overflow-hidden rounded-[999px] ring-1 ring-black/5">
                      <Image
                        src={r.src}
                        alt=""
                        fill
                        sizes="160px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <h3 className="mt-5 text-[12px] font-semibold text-[#1B1B1B]">
                  {r.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[240px] text-[10px] leading-[1.55] text-[#6B6B6B]">
                  {r.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="bg-[#FBFBF9] py-10 sm:py-12">
      <Container>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: "Generate Kundli", a: "Generate Now", icon: "spark", accent: "top" as const },
            { t: "Match Compatibility", a: "View Matching", icon: "heart", accent: "bottom" as const },
            { t: "Book Consultation", a: "Book Now", icon: "cal", accent: "top" as const },
            { t: "View Reports", a: "Get Reports", icon: "hour", accent: "bottom" as const },
          ].map((c) => (
            <a
              key={c.t}
              href="#"
              className={`group relative overflow-hidden rounded-[10px] border border-black/5 bg-white px-7 py-6 text-center shadow-[0_14px_40px_rgba(0,0,0,0.06)] transition-shadow duration-200 hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)] ${
                c.accent === "top"
                  ? "border-t-[3px] border-t-[#B55A17]"
                  : "border-b-[3px] border-b-[#B55A17]"
              }`}
            >
              <div className="mx-auto grid size-10 place-items-center rounded-full bg-white shadow-[0_10px_22px_rgba(0,0,0,0.10)] ring-1 ring-black/5">
                {c.icon === "spark" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 2l1.3 4.8L18 8l-4.7 1.2L12 14l-1.3-4.8L6 8l4.7-1.2L12 2z"
                      fill="#B55A17"
                      opacity="0.9"
                    />
                    <path
                      d="M19 13l.7 2.4L22 16l-2.3.6L19 19l-.7-2.4L16 16l2.3-.6L19 13z"
                      fill="#B55A17"
                      opacity="0.75"
                    />
                  </svg>
                ) : null}
                {c.icon === "heart" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 20s-7-4.6-9.2-8.6C1.4 8.4 3.2 5.7 6 5.1c1.8-.4 3.5.3 4.6 1.7 1.1-1.4 2.8-2.1 4.6-1.7 2.8.6 4.6 3.3 3.2 6.3C19 15.4 12 20 12 20z"
                      fill="#B55A17"
                      opacity="0.9"
                    />
                  </svg>
                ) : null}
                {c.icon === "cal" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 3v3M17 3v3" stroke="#B55A17" strokeWidth="2" strokeLinecap="round" />
                    <path
                      d="M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
                      stroke="#B55A17"
                      strokeWidth="2"
                      opacity="0.9"
                    />
                    <path d="M3 10h18" stroke="#B55A17" strokeWidth="2" opacity="0.8" />
                  </svg>
                ) : null}
                {c.icon === "hour" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 3h10M7 21h10"
                      stroke="#B55A17"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                    <path
                      d="M8 3c0 4 4 5 4 9s-4 5-4 9M16 3c0 4-4 5-4 9s4 5 4 9"
                      stroke="#B55A17"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                ) : null}
              </div>
              <div className="mt-4 text-[13px] font-medium text-[#1B1B1B]">
                {c.t}
              </div>
              <div className="mt-2 inline-flex items-center justify-center gap-2 text-[12px] font-medium text-[#B55A17]">
                {c.a} <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="block text-[12px] font-semibold text-[#6B6B6B]">
        {label}
      </span>
      <span className="mt-2 block rounded-[16px] border border-black/5 bg-[#FFFDFB] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
        <span className="block text-[14px] text-[#9A9A9A]">{placeholder}</span>
      </span>
    </label>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-[16px] border border-black/5 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
      <span className="text-[13px] text-[#6B6B6B]">{label}</span>
      <span className="text-[13px] font-semibold text-[#1B1B1B]">{value}</span>
    </div>
  );
}

function FieldIcon({ type }: { type: "pin" | "cal" | "clock" | "plus" }) {
  if (type === "pin") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 22s7-4.6 7-11a7 7 0 1 0-14 0c0 6.4 7 11 7 11z"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          opacity="0.6"
        />
        <circle cx="12" cy="11" r="2.4" fill="#1B1B1B" opacity="0.35" />
      </svg>
    );
  }
  if (type === "cal") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7 3v3M17 3v3"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          opacity="0.55"
        />
        <path
          d="M3 10h18"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          opacity="0.45"
        />
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          opacity="0.55"
        />
        <path
          d="M12 7.8v4.5l3 1.8"
          stroke="#1B1B1B"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.6"
        />
      </svg>
    );
  }
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 5v14M5 12h14"
        stroke="#1B1B1B"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

function Input({
  label,
  placeholder,
  rightIcon,
}: {
  label: string;
  placeholder: string;
  rightIcon?: "pin" | "cal" | "clock" | "plus";
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-medium text-[#1B1B1B]/70">
        {label}
      </span>
      <span className="relative mt-2 block">
        <input
          type="text"
          placeholder={placeholder}
          className="h-9 w-full rounded-[3px] border border-black/10 bg-white px-3 pr-10 text-[12px] text-[#1B1B1B] placeholder:text-[#9B9B9B] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#B55A17]/20"
        />
        {rightIcon ? (
          <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center">
            <FieldIcon type={rightIcon} />
          </span>
        ) : null}
      </span>
    </label>
  );
}

function Select({
  label,
  placeholder,
}: {
  label: string;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] font-medium text-[#1B1B1B]/70">
        {label}
      </span>
      <span className="relative mt-2 block">
        <select className="h-9 w-full appearance-none rounded-[3px] border border-black/10 bg-white px-3 pr-10 text-[12px] text-[#9B9B9B] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#B55A17]/20">
          <option value="">{placeholder}</option>
          <option>Option 1</option>
          <option>Option 2</option>
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="#1B1B1B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.6"
            />
          </svg>
        </span>
      </span>
    </label>
  );
}

function BigStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[20px] border border-black/5 bg-[#FFF7ED] p-6">
      <div className="font-[var(--font-display)] text-[26px] leading-none text-[#1B1B1B]">
        {value}
      </div>
      <div className="mt-2 text-[13px] text-[#6B6B6B]">{label}</div>
    </div>
  );
}

function HeroPill({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-block size-1.5 rounded-full bg-white/80" />
      <span>{label}</span>
    </div>
  );
}

function KundliDiagram() {
  return (
    <svg
      viewBox="0 0 200 200"
      width="78%"
      height="78%"
      aria-hidden="true"
    >
      <rect
        x="20"
        y="20"
        width="160"
        height="160"
        rx="14"
        fill="#FFF7ED"
        stroke="#E9D2B8"
      />
      <path
        d="M20 20 L180 180 M180 20 L20 180 M100 20 L100 180 M20 100 L180 100"
        stroke="#C97A2A"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="55"
        y="55"
        width="90"
        height="90"
        rx="12"
        fill="white"
        stroke="#E9D2B8"
      />
      <circle cx="100" cy="100" r="12" fill="#B55A17" opacity="0.9" />
    </svg>
  );
}

function AstrologerSilhouette() {
  return (
    <svg
      viewBox="0 0 220 280"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="robe" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C56E22" />
          <stop offset="1" stopColor="#8E430B" />
        </linearGradient>
        <radialGradient id="skin" cx="35%" cy="35%" r="70%">
          <stop offset="0" stopColor="#FFE1C7" />
          <stop offset="1" stopColor="#F3B890" />
        </radialGradient>
      </defs>
      <path
        d="M110 34c22 0 38 16 38 36 0 17-8 30-21 37v16c16 10 32 37 39 71 5 26 2 52-10 74H46c-12-22-15-48-10-74 7-34 23-61 39-71v-16c-13-7-21-20-21-37 0-20 16-36 56-36z"
        fill="url(#robe)"
        opacity="0.92"
      />
      <circle cx="110" cy="74" r="26" fill="url(#skin)" />
      <path
        d="M88 80c6 8 15 12 22 12s16-4 22-12"
        fill="none"
        stroke="#7A3A0C"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M72 150c32 18 70 18 102 0"
        fill="none"
        stroke="#FFE8CF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M80 210c30 18 70 18 100 0"
        fill="none"
        stroke="#FFE8CF"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

