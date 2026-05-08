import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2021.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.55)_70%,rgba(0,0,0,0.78)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <div className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 py-1 text-[11px] text-white/85 shadow-[0_10px_18px_rgba(0,0,0,0.18)]">
                Beginner Astrology
              </div>

              <h1 className="mt-5 font-[var(--font-display)] text-[34px] leading-[1.05] text-[#D78A2A] drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)] sm:text-[46px]">
                Understanding Your Birth Chart Basics
              </h1>

              <p className="mx-auto mt-4 max-w-[860px] text-[13px] leading-[1.75] text-white/85 sm:text-[14px]">
                A beginner-friendly guide to understanding how your birth chart
                works and what it reveals about your life patterns.
              </p>

              <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-6 text-[11px] text-white/80">
                <span className="inline-flex items-center gap-2">
                  <UserIcon /> Astrology Expert Team
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarIcon /> March 12, 2026
                </span>
                <span className="inline-flex items-center gap-2">
                  <ClockIcon /> 5 min read
                </span>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-14 sm:py-16">
        <Container>
          <div className="mx-auto grid max-w-[1100px] gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <article className="rounded-[10px] bg-white/0">
              <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
                <div className="relative h-[170px] w-full">
                  <Image
                    src="/Rectangle%201%20(15).png"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-8 space-y-7">
                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    What Is a Birth Chart?
                  </h2>
                  <p className="mt-2 text-[11px] leading-[1.75] text-[#6B6B6B]">
                    A birth chart is a visual snapshot of planetary positions at
                    the exact moment of your birth. It acts as a symbolic map
                    that helps you understand personality traits, life patterns,
                    and the energies influencing your unique path.
                  </p>
                </section>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    Why Your Birth Chart Matters
                  </h2>
                  <p className="mt-2 text-[11px] leading-[1.75] text-[#6B6B6B]">
                    Your chart helps you understand strengths, challenges, and
                    timing. It offers perspective on where you are, what you’re
                    here to learn, and how to navigate life’s transitions.
                  </p>
                </section>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    Key Elements in a Birth Chart
                  </h2>
                  <div className="mt-3 space-y-3 text-[11px] text-[#6B6B6B]">
                    <div className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <div>
                        <div className="font-medium text-[#1B1B1B]">Sun Sign</div>
                        <div className="mt-1 leading-[1.65]">
                          Your core identity, vitality, and life direction.
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <div>
                        <div className="font-medium text-[#1B1B1B]">Moon Sign</div>
                        <div className="mt-1 leading-[1.65]">
                          Emotions, instincts, needs, and inner world.
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <div>
                        <div className="font-medium text-[#1B1B1B]">Rising Sign</div>
                        <div className="mt-1 leading-[1.65]">
                          How others perceive you and how you approach new
                          experiences.
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    How to Start Reading Your Chart
                  </h2>
                  <p className="mt-2 text-[11px] leading-[1.75] text-[#6B6B6B]">
                    Start by identifying your Sun, Moon, and Rising signs. Then
                    explore the chart’s houses and aspects to see how different
                    parts of life connect.
                  </p>
                </section>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    Using Your Birth Chart in Daily Life
                  </h2>
                  <p className="mt-2 text-[11px] leading-[1.75] text-[#6B6B6B]">
                    Understanding your chart can help guide decision making,
                    improve communication, and identify favorable timing for
                    important steps such as career changes or relationship
                    planning.
                  </p>
                </section>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    Key Takeaways
                  </h2>
                  <ul className="mt-3 space-y-2 text-[11px] text-[#6B6B6B]">
                    <li className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <span>Birth charts reflect your personality patterns.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <span>Sun, Moon, and Rising are the essentials.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-[6px] inline-block size-[6px] rounded-full bg-[#F3B44A]" />
                      <span>Use astrology as guidance, not as fate.</span>
                    </li>
                  </ul>
                </section>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/Rectangle%201%20(16).png"
                        alt=""
                        fill
                        sizes="(min-width: 640px) 340px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
                    <div className="relative aspect-[4/3] w-full">
                      <Image
                        src="/Rectangle%202.png"
                        alt=""
                        fill
                        sizes="(min-width: 640px) 340px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <section>
                  <h2 className="font-[var(--font-display)] text-[16px] text-[#1B1B1B]">
                    Article FAQs
                  </h2>
                  <div className="mt-4 space-y-3">
                    <div className="rounded-[6px] bg-[#EFEFEF] px-5 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.08)]">
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <div className="text-[12px] font-semibold text-[#1B1B1B]">
                            Is astrology prediction always accurate?
                          </div>
                          <div className="mt-2 text-[11px] leading-[1.7] text-[#6B6B6B]">
                            Astrology provides guidance based on patterns and
                            cycles, but personal decisions and actions always
                            play an important role.
                          </div>
                        </div>
                        <ChevronDown />
                      </div>
                    </div>

                    {[
                      "Can beginners understand their birth chart?",
                      "Can beginners understand their birth chart?",
                      "Is astrology prediction always accurate?",
                    ].map((q, idx) => (
                      <div
                        key={`${q}-${idx}`}
                        className="flex items-center justify-between gap-6 rounded-[6px] bg-[#EFEFEF] px-5 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
                      >
                        <div className="text-[12px] font-medium text-[#1B1B1B]">
                          {q}
                        </div>
                        <ChevronRight />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </article>

            <aside className="lg:pt-2">
              <div className="rounded-[10px] border border-black/10 bg-white p-6 shadow-[0_18px_40px_rgba(0,0,0,0.08)]">
                <div className="text-[10px] text-[#6B6B6B]">Category Name</div>
                <div className="mt-1 text-[12px] font-semibold text-[#1B1B1B]">
                  Beginner Astrology
                </div>

                <div className="mt-4 text-[10px] text-[#6B6B6B]">Article Title</div>
                <div className="mt-1 text-[12px] font-semibold text-[#1B1B1B]">
                  Understanding Your Birth Chart Basics
                </div>

                <div className="mt-4 text-[10px] text-[#6B6B6B]">
                  Sub-description
                </div>
                <p className="mt-1 text-[11px] leading-[1.65] text-[#6B6B6B]">
                  A beginner-friendly guide to understanding how your birth
                  chart works and what it reveals about your life patterns.
                </p>

                <div className="mt-5 space-y-3 text-[11px] text-[#1B1B1B]">
                  <div>
                    <div className="text-[10px] text-[#6B6B6B]">Author</div>
                    <div className="mt-0.5 font-medium">Astrology Expert Team</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#6B6B6B]">Published Date</div>
                    <div className="mt-0.5 font-medium">March 12, 2026</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#6B6B6B]">Read Time</div>
                    <div className="mt-0.5 font-medium">5 min read</div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Read Latest Articles
          </h2>

          <div className="mx-auto mt-10 grid max-w-[1100px] gap-6 lg:grid-cols-3">
            {[
              {
                title: "Understanding Your Birth Chart Basics",
                img: "/Rectangle%201%20(17).png",
              },
              {
                title: "How Planetary Movements Affect Relationships",
                img: "/Rectangle%201%20(18).png",
              },
              {
                title: "Career Decisions and Astrology Timing",
                img: "/Rectangle%201%20(19).png",
              },
            ].map((p) => (
              <article
                key={p.title}
                className="overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="relative h-[136px] w-full">
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 340px, 100vw"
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
              href="/blogs"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[4px] border border-[#B55A17] bg-white px-7 text-[12px] font-medium text-[#1B1B1B] shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE8CF]"
            >
              Read More Articles <span aria-hidden="true">→</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2022.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.50)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center text-white">
              <h2 className="font-[var(--font-display)] text-[30px] leading-[1.15] sm:text-[40px]">
                Stay Updated With Weekly Insights
              </h2>
              <p className="mx-auto mt-4 max-w-[760px] text-[13px] leading-[1.75] text-white/85 sm:text-[14px]">
                Receive curated astrology insights and helpful articles delivered
                directly to your inbox.
              </p>

              <div className="mt-7 flex justify-center">
                <div className="flex items-center overflow-hidden rounded-[4px] bg-white shadow-[0_14px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/20">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="h-9 w-[280px] bg-white px-3 text-[12px] text-[#1B1B1B] placeholder:text-[#9B9B9B] focus:outline-none sm:w-[340px]"
                  />
                  <button className="h-9 bg-[#B55A17] px-6 text-[12px] font-medium text-white transition-colors hover:bg-[#A65012] active:bg-[#8E430B]">
                    Subscribe Now
                  </button>
                </div>
              </div>
            </div>
          </Container>
        </div>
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

function UserIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 12a4.2 4.2 0 1 0-4.2-4.2A4.2 4.2 0 0 0 12 12z"
        stroke="currentColor"
        strokeWidth="1.8"
        opacity="0.9"
      />
      <path
        d="M4.5 21a7.5 7.5 0 0 1 15 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 3v3M17 3v3"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
        stroke="currentColor"
        strokeWidth="1.8"
        opacity="0.85"
      />
      <path
        d="M3 10h18"
        stroke="currentColor"
        strokeWidth="1.8"
        opacity="0.7"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        opacity="0.85"
      />
      <path
        d="M12 7.8v4.5l3 1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  );
}

