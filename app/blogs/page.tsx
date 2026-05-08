import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { StartJourneyCta } from "@/components/marketing/StartJourneyCta";
import Link from "next/link";

type BlogPost = {
  slug: string;
  title: string;
  cover: string;
};

const POSTS: BlogPost[] = [
  {
    slug: "understanding-your-birth-chart-basics",
    title: "Understanding Your Birth Chart Basics",
    cover: "/Rectangle%201%20(12).png",
  },
  {
    slug: "how-planetary-movements-affect-relationships",
    title: "How Planetary Movements Affect Relationships",
    cover: "/Rectangle%201%20(13).png",
  },
  {
    slug: "career-decisions-and-astrology-timing",
    title: "Career Decisions and Astrology Timing",
    cover: "/Rectangle%201%20(14).png",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2018.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.75)_55%,rgba(255,255,255,0.55)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="mx-auto max-w-[980px] text-center">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.1] text-[#1B1B1B] sm:text-[44px]">
                Insights &amp; Astrology Guidance
              </h1>
              <p className="mx-auto mt-4 max-w-[900px] text-[13px] leading-[1.75] text-[#1B1B1B]/70 sm:text-[14px]">
                Explore thoughtfully written articles designed to help you
                understand astrology, make informed decisions, and navigate life
                with greater clarity.
              </p>

              <div className="mt-7 flex justify-center">
                <div className="flex items-center overflow-hidden rounded-[4px] bg-white shadow-[0_14px_30px_rgba(0,0,0,0.10)] ring-1 ring-black/10">
                  <div className="grid h-9 w-10 place-items-center text-[#6B6B6B]">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle
                        cx="11"
                        cy="11"
                        r="7"
                        stroke="currentColor"
                        strokeWidth="2"
                        opacity="0.7"
                      />
                      <path
                        d="M20 20l-3.2-3.2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Search articles, topics, or life guidance..."
                    className="h-9 w-[340px] bg-white px-3 text-[12px] text-[#1B1B1B] placeholder:text-[#9B9B9B] focus:outline-none sm:w-[420px]"
                  />
                  <button className="h-9 bg-[#B55A17] px-5 text-[12px] font-medium text-white transition-colors hover:bg-[#A65012] active:bg-[#8E430B]">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-14 sm:py-16">
        <Container>
          <div className="mx-auto flex max-w-[1100px] flex-wrap justify-center gap-3">
            <Pill active>All</Pill>
            {["Career", "Relationship", "Money", "Spiritual", "Beginner Astrology"].map(
              (t) => (
                <Pill key={t}>{t}</Pill>
              ),
            )}
          </div>

          <div className="mx-auto mt-10 grid max-w-[1100px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 9 }).map((_, i) => {
              const post = POSTS[i % POSTS.length]!;

              return (
                <Link
                  key={`${post.slug}-${i}`}
                  href={`/blogs/${post.slug}`}
                  className="block overflow-hidden rounded-[8px] border border-black/10 bg-white shadow-[0_14px_30px_rgba(0,0,0,0.08)] transition-transform hover:-translate-y-0.5"
                >
                  <article>
                    <div className="relative h-[136px] w-full">
                      <Image
                        src={post.cover}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="px-5 pb-5 pt-4">
                      <h3 className="text-[12px] font-semibold leading-[1.25] text-[#1B1B1B]">
                        {post.title}
                      </h3>
                      <div className="mt-2 text-[10px] text-[#6B6B6B]">
                        Beginner Guide • 5 min read
                      </div>
                      <p className="mt-3 text-[10px] leading-[1.55] text-[#6B6B6B]">
                        Learn how your birth chart works and what planetary
                        positions reveal about your personality and life
                        direction.
                      </p>
                      <div className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium text-[#B55A17]">
                        Read Article <span aria-hidden="true">→</span>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="#"
              className="inline-flex h-9 items-center justify-center rounded-[4px] border border-[#B55A17] bg-white px-8 text-[12px] font-medium text-[#1B1B1B] shadow-[0_10px_20px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE8CF]"
            >
              Load More Articles
            </a>
          </div>
        </Container>
      </section>

      <StartJourneyCta />

      <SiteFooter />
    </main>
  );
}

function Pill({
  children,
  active = false,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <button
      className={`h-8 rounded-full border px-5 text-[11px] font-medium shadow-[0_10px_18px_rgba(0,0,0,0.06)] transition-colors ${
        active
          ? "border-[#B55A17] bg-[#B55A17] text-white"
          : "border-[#B55A17]/55 bg-white text-[#1B1B1B] hover:bg-[#FFF7ED]"
      }`}
    >
      {children}
    </button>
  );
}

