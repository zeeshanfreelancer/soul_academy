import { Container } from "@/components/ui/Container";

export function SiteHeader() {
  return (
    <header className="relative z-30 bg-white shadow-[0_8px_28px_rgba(0,0,0,0.08)]">
      <Container className="h-[74px]">
        <div className="flex h-[74px] items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <div className="grid size-[46px] place-items-center rounded-full bg-[#FFF7ED]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20 7.3c-1.3-2.3-4.3-3.8-7.7-3.2-2.3.4-4.2 1.8-5.3 3.6 2.4-1 5.5-.7 7.6.9 2.1 1.6 2.9 4.3 2.3 6.7 2.2-1.7 3.9-4.8 3.1-8z"
                  fill="#B55A17"
                  opacity="0.95"
                />
                <path
                  d="M4 16.7c1.3 2.3 4.3 3.8 7.7 3.2 2.3-.4 4.2-1.8 5.3-3.6-2.4 1-5.5.7-7.6-.9-2.1-1.6-2.9-4.3-2.3-6.7-2.2 1.7-3.9 4.8-3.1 8z"
                  fill="#D78A2A"
                  opacity="0.95"
                />
              </svg>
            </div>

            <div className="leading-[1.05]">
              <div className="font-[var(--font-display)] text-[18px] tracking-[0.06em]">
                <span className="text-[#B55A17]">SOUL</span>{" "}
                <span className="text-[#8B8B8B]">ACADEMY</span>
              </div>
              <div className="mt-1 inline-flex rounded-[6px] bg-[#F6C28B] px-2 py-[2px] text-[10px] font-semibold tracking-[0.12em] text-[#8E430B]">
                ASTROLOGY • MATCHING
              </div>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex h-9 items-center justify-center rounded-[6px] bg-[#B55A17] px-6 text-[13px] font-medium text-white shadow-[0_10px_18px_rgba(181,90,23,0.32)] transition-all duration-200 hover:bg-[#A65012] active:bg-[#8E430B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/40"
            >
              Generate Kundli
            </a>
            <a
              href="#"
              className="inline-flex h-9 items-center justify-center rounded-[6px] border border-[#B55A17] bg-white px-6 text-[13px] font-medium text-[#1B1B1B] shadow-[0_10px_18px_rgba(0,0,0,0.06)] transition-colors hover:bg-[#FFF7ED] active:bg-[#FFE8CF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/35"
            >
              Login
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="grid size-9 place-items-center rounded-[6px] bg-[#25D366] shadow-[0_10px_18px_rgba(37,211,102,0.25)] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/50"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M20.4 11.9c0 4.6-3.7 8.3-8.3 8.3-1.5 0-3-.4-4.3-1.1L4 20l1-3.7c-.8-1.3-1.3-2.8-1.3-4.4C3.7 7.3 7.4 3.6 12 3.6c4.6 0 8.4 3.7 8.4 8.3z"
                  fill="white"
                  opacity="0.22"
                />
                <path
                  d="M9.7 7.9c-.2-.4-.4-.4-.6-.4h-.6c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.2 0 1.3.9 2.6 1.1 2.8.1.2 1.8 2.9 4.5 4 .6.3 1.1.4 1.5.5.6.2 1.1.2 1.5.1.5-.1 1.6-.6 1.8-1.2.2-.6.2-1.1.1-1.2-.1-.2-.2-.2-.5-.4l-1.7-.8c-.2-.1-.4-.1-.6.1-.2.2-.7.8-.9 1-.1.2-.3.2-.6.1-.2-.1-1-.4-1.9-1.3-.7-.6-1.1-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.2.3-.4.1-.2.1-.3 0-.5l-.8-1.8z"
                  fill="white"
                />
              </svg>
            </a>
          </div>
        </div>
      </Container>

      <div className="bg-[#F3B44A]">
        <Container className="h-[46px]">
          <div className="flex h-[46px] items-center justify-between">
            <nav className="flex items-center gap-7 text-[13px] font-medium text-[#1B1B1B]">
              <a
                href="/"
                className="relative py-2 after:absolute after:bottom-[6px] after:left-0 after:h-[2px] after:w-full after:bg-[#1B1B1B]"
              >
                Home
              </a>
              {[
                "About",
                "Daily Direction",
                "Reports",
                "Blogs",
                "Price & Plans",
                "Consultation",
                "Contact",
              ].map((t) => (
                <a
                  key={t}
                  href={
                    t === "About"
                      ? "/about"
                      : t === "Consultation"
                        ? "/consultation"
                        : t === "Blogs"
                          ? "/blogs"
                          : t === "Contact"
                            ? "/contact"
                            : t === "Price & Plans"
                              ? "/price-plans"
                              : "#"
                  }
                  className="py-2 text-[#1B1B1B]/85 transition-colors hover:text-[#1B1B1B]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {t}
                    {t === "Reports" ? (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        className="opacity-80"
                      >
                        <path
                          d="M6 9l6 6 6-6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : null}
                  </span>
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-7 text-[12px] text-[#1B1B1B]/85 lg:flex">
              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-full bg-white shadow-[0_10px_18px_rgba(0,0,0,0.10)]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M6.6 10.8c1.8 3.5 3.1 4.8 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1 .4 2.1.7 3.2.8.5 0 .9.4.9.9V20c0 .5-.4.9-.9.9C11.8 20.9 3.1 12.2 3.1 1.9c0-.5.4-.9.9-.9H6.2c.5 0 .9.4.9.9.1 1.1.4 2.2.8 3.2.2.4.1.9-.2 1.2l-2.1 2.2z"
                      fill="#1B1B1B"
                      opacity="0.85"
                    />
                  </svg>
                </span>
                <div className="leading-tight">
                  <div className="font-semibold text-[#1B1B1B]">Contact Us:</div>
                  <div className="text-[12px] text-[#1B1B1B]/80">
                    +91 98765 43210
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="grid size-9 place-items-center rounded-full bg-white shadow-[0_10px_18px_rgba(0,0,0,0.10)]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 6h16v12H4V6z"
                      fill="#1B1B1B"
                      opacity="0.16"
                    />
                    <path
                      d="M4 7l8 6 8-6"
                      stroke="#1B1B1B"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      opacity="0.8"
                    />
                    <path
                      d="M5 18h14"
                      stroke="#1B1B1B"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity="0.4"
                    />
                  </svg>
                </span>
                <div className="leading-tight">
                  <div className="font-semibold text-[#1B1B1B]">Email Us:</div>
                  <div className="text-[12px] text-[#1B1B1B]/80">
                    support@astroguide.com
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
}

