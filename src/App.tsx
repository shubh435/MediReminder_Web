import { useMemo } from "react";
import { motion } from "framer-motion";
import Container from "./components/Container";
import Button from "./components/Button";
import AppIcon from "./components/AppIcon";
import PhoneMock from "./components/PhoneMock";
import FeatureCard from "./components/FeatureCard";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "MediReminder",
  applicationCategory: "HealthApplication",
  operatingSystem: "Android, iOS",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  downloadUrl: [
    "https://play.google.com/store/apps/details?id=com.mediminderofficial",
    "https://apps.apple.com/app/id0000000000",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.7",
    reviewCount: "1200",
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: "easeOut" },
};

const features = [
  {
    title: "On-Time Pill Alerts",
    desc: "Loud notifications so you never miss a dose.",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6l3 2"
        />
        <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: "Family-Friendly",
    desc: "Built for parents and elders with clear, simple UI.",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path strokeWidth="1.5" d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M4 20a6 6 0 0 1 16 0"
        />
      </svg>
    ),
  },
  {
    title: "Missed Dose Alerts",
    desc: "Smart follow-ups when a reminder is missed.",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path strokeWidth="1.5" strokeLinecap="round" d="M12 8v5" />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
        <path strokeWidth="1.5" d="M12 3a9 9 0 1 0 9 9" />
      </svg>
    ),
  },
  {
    title: "Simple & Clean UI",
    desc: "Fast to set up, elegant to use every day.",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <rect x="4" y="4" width="16" height="16" rx="3" strokeWidth="1.5" />
        <path strokeWidth="1.5" d="M8 9h8M8 13h5" />
      </svg>
    ),
  },
  {
    title: "Send history to your doctor",
    desc: "Share your pill history securely with any doctor in seconds.",
    icon: (
      <svg
        className="h-6 w-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
      >
        <path
          strokeWidth="1.5"
          strokeLinecap="round"
          d="M12 6v6m0 0h4m-4 0H8"
        />
        <rect x="4" y="4" width="16" height="16" rx="3" strokeWidth="1.5" />
        <path strokeWidth="1.5" d="M7 16h10" />
      </svg>
    ),
  },
];

function HeadTags() {
  const ldJson = useMemo(() => JSON.stringify(structuredData), []);
  return (
    <>
      <title>MediReminder – Best Pill Reminder App for Daily Medicines</title>
      <meta
        name="description"
        content="MediReminder is a simple and reliable pill reminder app to help you and your family take medicines on time. Perfect for parents and elders."
      />
      <link rel="canonical" href="https://shubh435.github.io/medireminder" />
      <meta
        property="og:title"
        content="MediReminder – Best Pill Reminder App for Daily Medicines"
      />
      <meta
        property="og:description"
        content="MediReminder is a simple and reliable pill reminder app to help you and your family take medicines on time. Perfect for parents and elders."
      />
      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://shubh435.github.io/medireminder"
      />
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="MediReminder – Best Pill Reminder App for Daily Medicines"
      />
      <meta
        name="twitter:description"
        content="MediReminder is a simple and reliable pill reminder app to help you and your family take medicines on time. Perfect for parents and elders."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson }}
      />
    </>
  );
}

export default function App() {
  return (
    <>
      <HeadTags />
      <main>
        <header className="gradient-hero text-[#F8FAFC]">
          <Container className="flex flex-col gap-10 py-16 md:py-24">
            <motion.div
              {...fadeUp}
              className="flex flex-col md:flex-row items-center justify-between gap-10"
            >
              <div className="max-w-2xl space-y-6">
                <div className="flex items-center gap-3">
                  <AppIcon />
                  <span className="text-lg font-semibold">MediReminder</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  MediReminder – The Smart Pill Reminder App for You &amp; Your
                  Family
                </h1>
                <p className="text-lg md:text-xl text-white/90">
                  Never miss a dose again. Loud, simple medicine reminders for
                  parents, elders, and busy people.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Button
                    href="https://play.google.com/store/apps/details?id=com.mediminderofficial"
                    primary
                    ariaLabel="Download the app"
                  >
                    Download the App
                  </Button>
                  <Button
                    href="https://play.google.com/store/apps/details?id=com.mediminderofficial"
                    ariaLabel="View on Play Store"
                  >
                    View on Play Store
                  </Button>
                </div>
              </div>
              <div className="w-full max-w-sm">
                <PhoneMock />
              </div>
            </motion.div>
          </Container>
        </header>

        <section>
          <Container className="py-14 md:py-18">
            <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <FeatureCard
                  key={feature.title}
                  title={feature.title}
                  desc={feature.desc}
                  icon={feature.icon}
                />
              ))}
            </motion.div>
          </Container>
        </section>

        <section>
          <Container className="py-10 md:py-14">
            <motion.div
              {...fadeUp}
              className="bg-white card-shadow rounded-2xl p-8 md:p-10"
            >
              <h2 className="text-2xl font-bold mb-3">Why MediReminder?</h2>
              <p className="text-lg text-slate-700 leading-relaxed">
                MediReminder is the best pill reminder app for families who need
                a reliable medicine reminder app every single day. It keeps
                parents and elders on schedule with on-time alerts, simple
                controls, and a clean interface that takes seconds to set up.
                Stay confident that every dose is taken on time, together.
              </p>
            </motion.div>
          </Container>
        </section>

        <section>
          <Container className="py-10 md:py-14">
            <motion.div
              {...fadeUp}
              className="bg-white card-shadow rounded-2xl p-8 md:p-10"
            >
              <h2 className="text-2xl font-bold mb-4">See the app in action</h2>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 grid gap-3">
                  <div className="h-3 w-24 bg-gradient-to-r from-primaryStart to-primaryEnd rounded-full" />
                  <div className="h-8 w-56 bg-slate-100 rounded-xl" />
                  <div className="h-4 w-40 bg-slate-100 rounded-full" />
                  <div className="h-20 bg-slate-50 rounded-xl" />
                  <div className="flex gap-3">
                    <div className="h-10 flex-1 bg-slate-100 rounded-lg" />
                    <div className="h-10 flex-1 bg-slate-100 rounded-lg" />
                  </div>
                </div>
                <div className="flex-1">
                  <PhoneMock />
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        <section>
          <Container className="py-12">
            <motion.div
              {...fadeUp}
              className="bg-gradient-to-r from-primaryStart to-primaryEnd text-[#F8FAFC] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">
                  Start taking medicines on time — every day.
                </h3>
                <p className="text-white/90">
                  Download MediReminder and get peace of mind for you and your
                  family.
                </p>
              </div>
              <Button
                href="https://play.google.com/store/apps/details?id=com.mediminderofficial"
                primary
                ariaLabel="Download MediReminder"
              >
                Download MediReminder
              </Button>
            </motion.div>
          </Container>
        </section>

        <footer className="bg-[#1E1E2F] text-[#F8FAFC]">
          <Container className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-white/80">
              © {new Date().getFullYear()} MediReminder. All rights reserved.
            </div>
            <div className="flex items-center gap-4 text-sm text-white/80">
              <a href="#privacy" className="hover:text-white">
                Privacy
              </a>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </div>
          </Container>
        </footer>
      </main>
    </>
  );
}
