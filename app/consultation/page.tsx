import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2026.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.50)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.55)_100%)]" />
          <Container className="relative py-16 sm:py-20">
            <div className="mx-auto max-w-[860px] text-center text-white">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.08] sm:text-[48px]">
                Speak Directly With an Expert
                <br />
                Astrologer
              </h1>
              <p className="mx-auto mt-5 max-w-[760px] text-[13px] leading-[1.75] text-white/85 sm:text-[14px]">
                Gain profound insights through a private session with our
                world-class practitioners.
                <br />
                Clarity awaits.
              </p>

              <div className="mx-auto mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldIcon /> Secure Booking
                </span>
                <span className="text-white/55">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <LockIcon /> Confidential Sessions
                </span>
                <span className="text-white/55">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <StarIcon /> Trusted Experts
                </span>
              </div>

              <div className="mt-8 flex justify-center">
                <a
                  href="#"
                  className="inline-flex h-10 items-center justify-center rounded-[4px] bg-[#B55A17] px-7 text-[12px] font-medium text-white shadow-[0_12px_26px_rgba(0,0,0,0.22)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B]"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Why Choose a Personal Consultation
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1100px] gap-6 lg:grid-cols-2">
            {[
              {
                title: "Guidance Tailored to You",
                desc: "Receive insights based on your personal birth chart and life circumstances. Every recommendation is customized to your specific questions and goals.",
                img: "/Rectangle%201%20(8).png",
              },
              {
                title: "Make Confident Life Decisions",
                desc: "Understand the best timing and direction for career, relationships, finances, and personal growth. Gain clarity before making major life choices.",
                img: "/Rectangle%201%20(9).png",
              },
              {
                title: "Get Answers Faster",
                desc: "Instead of guessing or overthinking, receive structured guidance during your session. Focus on what truly matters and avoid unnecessary uncertainty.",
                img: "/Rectangle%201%20(10).png",
              },
              {
                title: "Safe and Private Discussions",
                desc: "Your information and discussions remain confidential and secure. Speak freely and comfortably without concerns about privacy.",
                img: "/Rectangle%201%20(11).png",
              },
            ].map((c) => (
              <article
                key={c.title}
                className="overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="relative h-[132px] w-full">
                  <Image
                    src={c.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-6 pb-6 pt-5">
                  <h3 className="text-[12px] font-semibold text-[#1B1B1B]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-[1.6] text-[#6B6B6B]">
                    {c.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Select Your Appointment Slot
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1100px] gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <aside className="rounded-[10px] border border-black/10 bg-[#EFEFEF] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:p-5">
              <div className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                How to Book Your Consultation
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-[8px] bg-white px-4 py-4 shadow-[0_10px_20px_rgba(0,0,0,0.06)]">
                  <div className="text-[10px] text-[#6B6B6B]">Step 01</div>
                  <div className="mt-1 flex items-start justify-between gap-4">
                    <div className="text-[12px] font-semibold text-[#1B1B1B]">
                      Select Your Preferred Date
                    </div>
                    <ChevronDown />
                  </div>
                  <p className="mt-2 text-[10px] leading-[1.55] text-[#6B6B6B]">
                    Browse the calendar and choose a day that fits your
                    availability. Available dates are highlighted for easy
                    selection.
                  </p>
                </div>

                {[
                  { step: "Step 02", title: "Pick a Suitable Time Slot" },
                  { step: "Step 03", title: "Review and Confirm Your Booking" },
                  { step: "Step 04", title: "Attend Your Consultation Session" },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="rounded-[8px] bg-white px-4 py-4 shadow-[0_10px_20px_rgba(0,0,0,0.06)]"
                  >
                    <div className="text-[10px] text-[#6B6B6B]">{s.step}</div>
                    <div className="mt-1 flex items-start justify-between gap-4">
                      <div className="text-[12px] font-semibold text-[#1B1B1B]">
                        {s.title}
                      </div>
                      <ChevronRight />
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <div>
              <div className="rounded-[10px] border border-black/10 bg-[#EFEFEF] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:p-5">
                <div className="flex items-center justify-between">
                  <button
                    aria-label="Previous month"
                    className="grid size-9 place-items-center rounded-full bg-white shadow-[0_10px_18px_rgba(0,0,0,0.10)] ring-1 ring-black/5"
                  >
                    <span className="text-[16px] leading-none">‹</span>
                  </button>

                  <div className="flex items-center gap-2 rounded-[10px] bg-white px-4 py-2 text-[14px] font-semibold text-[#1B1B1B] shadow-[0_10px_18px_rgba(0,0,0,0.08)] ring-1 ring-black/5">
                    <span>April</span>
                    <span className="text-[#B55A17]">•</span>
                    <span>2026</span>
                  </div>

                  <button
                    aria-label="Next month"
                    className="grid size-9 place-items-center rounded-full bg-white shadow-[0_10px_18px_rgba(0,0,0,0.10)] ring-1 ring-black/5"
                  >
                    <span className="text-[16px] leading-none">›</span>
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-7 gap-2 text-center text-[10px] font-medium text-[#6B6B6B]">
                  {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                    <div key={d} className="py-1">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="mt-2 grid grid-cols-7 gap-2">
                  {[
                    { v: "29", muted: true },
                    { v: "30", muted: true },
                    { v: "31", muted: true },
                    { v: "1" },
                    { v: "2" },
                    { v: "3" },
                    { v: "4" },
                    { v: "5" },
                    { v: "6" },
                    { v: "7", outlined: true },
                    { v: "8" },
                    { v: "9" },
                    { v: "10" },
                    { v: "11" },
                    { v: "12" },
                    { v: "13" },
                    { v: "14", selected: true },
                    { v: "15", range: true },
                    { v: "16", range: true },
                    { v: "17", range: true },
                    { v: "18", range: true },
                    { v: "19", range: true },
                    { v: "20", range: true },
                    { v: "21", range: true },
                    { v: "22", range: true },
                    { v: "23", selected: true },
                    { v: "24" },
                    { v: "25" },
                    { v: "26" },
                    { v: "27" },
                    { v: "28" },
                    { v: "29" },
                    { v: "30" },
                    { v: "1", muted: true },
                    { v: "2", muted: true },
                  ].map((d, idx) => (
                    <button
                      key={`${d.v}-${idx}`}
                      className={[
                        "h-9 rounded-[6px] text-[11px] font-medium shadow-[0_6px_14px_rgba(0,0,0,0.06)] ring-1 ring-black/5 transition",
                        d.muted
                          ? "bg-white text-[#D2B8A6]"
                          : "bg-white text-[#1B1B1B] hover:bg-[#FFF7ED]",
                        d.range ? "bg-[#F3B44A]/40" : "",
                        d.selected ? "bg-[#B55A17] text-white hover:bg-[#A65012]" : "",
                        d.outlined ? "ring-2 ring-[#B55A17]" : "",
                      ].join(" ")}
                    >
                      {d.v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                  Pick Your Preferred Time Slot:
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    "10:00 AM",
                    "10:30 AM",
                    "11:00 AM",
                    "12:30 PM",
                    "02:00 PM",
                    "05:30 PM",
                  ].map((t) => (
                    <button
                      key={t}
                      className="h-9 rounded-full border border-[#B55A17]/55 bg-white px-5 text-[11px] font-medium text-[#1B1B1B] shadow-[0_10px_18px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE8CF]"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <div className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                  Select Consultation Type:
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-6 text-[11px] text-[#1B1B1B]">
                  {[
                    { t: "Video", checked: true },
                    { t: "Audio" },
                    { t: "Chat Session" },
                  ].map((o) => (
                    <label key={o.t} className="inline-flex items-center gap-2">
                      <span
                        className={`grid size-4 place-items-center rounded-full border border-black/20 bg-white ${
                          o.checked ? "border-[#B55A17]" : ""
                        }`}
                      >
                        {o.checked ? (
                          <span className="size-2.5 rounded-full bg-[#B55A17]" />
                        ) : null}
                      </span>
                      <span>{o.t}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="mt-8 inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-[#B55A17] text-[12px] font-medium text-white shadow-[0_14px_28px_rgba(0,0,0,0.14)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B]">
                Book Consultation
              </button>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Frequently Asked Questions
          </h2>

          <div className="mx-auto mt-10 max-w-[1100px] space-y-3">
            <div className="rounded-[6px] bg-[#EFEFEF] px-6 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="text-[13px] font-semibold text-[#1B1B1B]">
                    Is astrology prediction always accurate?
                  </div>
                  <div className="mt-2 text-[11px] leading-[1.7] text-[#6B6B6B]">
                    Astrology provides guidance based on patterns and cycles,
                    but personal decisions and actions always play an important
                    role.
                  </div>
                </div>
                <ChevronDown />
              </div>
            </div>

            {[
              "Can beginners understand their birth chart?",
              "Can beginners understand their birth chart?",
              "Is astrology prediction always accurate?",
              "Can beginners understand their birth chart?",
              "Is astrology prediction always accurate?",
            ].map((q, idx) => (
              <div
                key={`${q}-${idx}`}
                className="flex items-center justify-between gap-6 rounded-[6px] bg-[#EFEFEF] px-6 py-5 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="text-[13px] font-medium text-[#1B1B1B]">
                  {q}
                </div>
                <ChevronRight />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SiteFooter />
    </main>
  );
}

function ChevronDown() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="mt-0.5 shrink-0 opacity-70"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="mt-0.5 shrink-0 opacity-70"
    >
      <path
        d="M10 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="opacity-90"
    >
      <path
        d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="opacity-90"
    >
      <path
        d="M7 11V8a5 5 0 0 1 10 0v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M6 11h12v10H6V11z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="opacity-90"
    >
      <path
        d="M12 2l2.4 6.3 6.6.4-5.2 4.1 1.8 6.4L12 15.9 6.4 19.2l1.8-6.4L3 8.7l6.6-.4L12 2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

