import { SiteFooter } from "@/components/marketing/SiteFooter";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { Container } from "@/components/ui/Container";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#FFFBF6] text-[#1B1B1B]">
      <SiteHeader />

      <section className="relative overflow-hidden">
        <div className="bg-[url('/image%2040.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.28)_44%,rgba(0,0,0,0.10)_72%,rgba(0,0,0,0.28)_100%)]" />
          <Container className="relative py-14 sm:py-16">
            <div className="max-w-[760px] text-center text-white sm:text-left">
              <h1 className="font-[var(--font-display)] text-[34px] leading-[1.05] sm:text-[46px]">
                Get in Touch With Us
              </h1>
              <p className="mt-4 max-w-[640px] text-[13px] leading-[1.7] text-white/85 sm:text-[14px]">
                We are here to answer your questions, guide your journey, and
                support your experience.
              </p>
            </div>
          </Container>
        </div>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] py-16 sm:py-20">
        <Container>
          <h2 className="text-center font-[var(--font-display)] text-[30px] text-[#1B1B1B] sm:text-[36px]">
            Send Us a Message
          </h2>

          <div className="mx-auto mt-10 max-w-[640px] rounded-[10px] border border-black/10 bg-white p-7 shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:p-8">
            <form className="space-y-4" action="#">
              <Field label="Full Name" placeholder="Enter your full name" />
              <Field
                label="Contact Number (Optional)"
                placeholder="Enter WhatsApp number"
              />
              <Field label="Email" placeholder="Enter email address" />
              <SelectField label="Subject" placeholder="Select subject" />
              <TextAreaField label="Message" placeholder="Type your message here..." />

              <button
                type="submit"
                className="mt-2 inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-[#B55A17] text-[12px] font-medium text-white shadow-[0_14px_28px_rgba(0,0,0,0.14)] transition-colors hover:bg-[#A65012] active:bg-[#8E430B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/40"
              >
                Send Message
              </button>
            </form>
          </div>
        </Container>
      </section>

      <section className="bg-[radial-gradient(900px_420px_at_50%_0%,rgba(0,0,0,0.06),transparent_55%),linear-gradient(180deg,#FFF8EF_0%,#FFFBF6_100%)] pb-16 sm:pb-20">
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

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="block text-[11px] font-medium text-[#1B1B1B]/70">
        {label}
      </span>
      <input
        type="text"
        placeholder={placeholder}
        className="mt-2 h-9 w-full rounded-[3px] border border-black/10 bg-white px-3 text-[12px] text-[#1B1B1B] placeholder:text-[#9B9B9B] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#B55A17]/20"
      />
    </label>
  );
}

function SelectField({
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
          <option>General Inquiry</option>
          <option>Consultation</option>
          <option>Reports</option>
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

function TextAreaField({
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
      <textarea
        placeholder={placeholder}
        rows={5}
        className="mt-2 w-full resize-none rounded-[3px] border border-black/10 bg-white px-3 py-2 text-[12px] text-[#1B1B1B] placeholder:text-[#9B9B9B] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] focus:outline-none focus:ring-2 focus:ring-[#B55A17]/20"
      />
    </label>
  );
}

