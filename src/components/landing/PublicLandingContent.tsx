"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Baby,
  BookOpen,
  CheckCircle,
  Flower2,
  HeartHandshake,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { containerVariants, itemVariants, hoverButton } from "@/lib/animations";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionDivider } from "@/components/ui/section-divider";
import { DecorativeAccents } from "@/components/ui/decorative-accents";
import { AnimatedWrapper } from "@/components/ui/animated-wrapper";
import { Button } from "@/components/ui/button";
import { SectionBand } from "@/components/ui/section-band";
import { HeroSlideshow, type HeroSlide } from "@/components/ui/hero-slideshow";
import { CHARITY_PROJECTS } from "@/lib/constants";
import { CHARITY_ICONS } from "@/lib/charity-icons";
import {
  PUBLIC_PAGE_WRAPPER_CLASS,
  SECTION_CONTENT_SPACING,
  SECTION_CTA_SPACING,
  CLOSING_SECTION_SURFACE_CLASS,
} from "@/lib/page-config";

const HERO_SLIDES: HeroSlide[] = [
  {
    src: "/images/veranstaltungen/gemeinschaft-saal-1.jpg",
    alt: "Gemeinschaftsveranstaltung – Muslimin e.V. in Berlin",
  },
  {
    src: "/images/veranstaltungen/gemeinschaft-gebet.jpg",
    alt: "Gemeinsames Gebet bei einer Veranstaltung von Muslimin e.V.",
  },
  {
    src: "/images/veranstaltungen/veranstaltung-januar-2026-2.jpg",
    alt: "Begegnung bei einer Veranstaltung im Januar 2026",
  },
  {
    src: "/images/veranstaltungen/gemeinschaft-vortrag.jpg",
    alt: "Vortrag in der Gemeinschaft von Muslimin e.V.",
  },
];

// TODO: finaler Text von Kathi (5 Stichpunkte)
const ABOUT_BULLETS = [
  "Ein geschützter Raum von Frauen für Frauen",
  "Religiöse Bildung nach den Lehren der Ahlul-Bayt (a)",
  "Ein Ort, an dem sich Mütter mit ihren Kindern aufgehoben fühlen",
  "Gemeinschaft und Schwesternschaft, die im Alltag trägt",
  "Engagement für Bedürftige in Berlin und weltweit",
];

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
};

const FEATURES: Feature[] = [
  {
    icon: Users,
    title: "Starke Gemeinschaft",
    description:
      "Vernetzung mit Schwestern, die dich verstehen, stärken und begleiten.",
    href: "/uber-uns",
  },
  {
    icon: Flower2,
    title: "Von Frauen für Frauen",
    description:
      "Wir sind wirklich ein Verein von Frauen für Frauen — hier fühlen sich auch Mütter aufgehoben.",
    href: "/uber-uns",
  },
  {
    icon: Baby,
    title: "Kinderfreundlich",
    description:
      "Kinderprogramme und Kinderbetreuung, damit Mütter entspannt teilnehmen können.",
    href: "/veranstaltungen",
  },
  {
    icon: BookOpen,
    title: "Religiöse Bildung",
    description:
      "Vorträge, Workshops und Seminare zu spirituellen und gesellschaftlichen Themen.",
    href: "/veranstaltungen",
  },
  {
    icon: Sparkles,
    title: "Events & Aktivitäten",
    description:
      "Regelmäßige Veranstaltungen — von Vorträgen bis zu Wohltätigkeitsaktionen.",
    href: "/veranstaltungen",
  },
  {
    icon: HeartHandshake,
    title: "Frauenorientiert",
    description:
      "Angebote, die sich an den Lebensrealitäten muslimischer Frauen orientieren.",
    href: "/mitglied-werden",
  },
];

const CORE_GOALS = [
  {
    title: "Wissen vertiefen",
    description: "Religiöse Bildung, die Herz und Verstand gleichermaßen stärkt.",
  },
  {
    title: "Identität stärken",
    description: "Selbstbewusst als muslimische Frau in unserer Gesellschaft leben.",
  },
  {
    title: "Begegnung schaffen",
    description: "Austausch und Dialog — untereinander und mit der Gesellschaft.",
  },
  {
    title: "Geborgenheit geben",
    description: "Ein vertrauensvoller Raum, in dem jede Frau willkommen ist.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
}: Feature) {
  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border-2 border-sand-300/90 bg-gradient-to-br from-cream-50 via-sand-50 to-sand-100/70 p-7 shadow-[0_8px_24px_-18px_rgba(50,46,42,0.5)] transition-all duration-300 before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-sage-600/45 hover:-translate-y-1 hover:border-sage-300 hover:shadow-[0_16px_34px_-22px_rgba(50,46,42,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2"
    >
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-sage-700 text-white shadow-sm ring-1 ring-sage-800/20">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-bold text-charcoal-800">{title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-charcoal-700">
        {description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 transition-colors group-hover:text-clay-600">
        Mehr erfahren
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

export function PublicLandingContent() {
  return (
    <motion.main
      className={PUBLIC_PAGE_WRAPPER_CLASS}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Hero — full-width photo slideshow */}
      <HeroSlideshow slides={HERO_SLIDES} className="h-[70vh] min-h-[480px] max-h-[760px]">
        <motion.div
          variants={itemVariants}
          className="mx-auto max-w-4xl px-4 text-center"
        >
          <h1 className="font-heading text-4xl font-bold leading-tight text-white drop-shadow-md md:text-6xl text-wrap-balance">
            Deine Schwesternschaft
            <br />
            <span className="text-clay-200">Im Glauben verbunden</span>
          </h1>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <motion.div {...hoverButton} className="w-full sm:w-auto">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto bg-clay-500 hover:bg-clay-600 text-white"
              >
                <Link href="/mitglied-werden">Mitglied werden</Link>
              </Button>
            </motion.div>
            <motion.div {...hoverButton} className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto border-cream-100 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Link href="/spenden">Jetzt unterstützen</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </HeroSlideshow>

      <div className="container mx-auto px-4">
        {/* Wer wir sind — 5 Stichpunkte */}
        <section className="relative z-10 pt-12 pb-12 md:pt-16 md:pb-16">
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="rounded-2xl border border-sand-300/70 bg-white/82 px-6 py-8 shadow-[0_14px_40px_-28px_rgba(50,46,42,0.45)] backdrop-blur-sm md:px-10 md:py-10">
              <SectionHeading
                title="Ein Verein von Frauen für Frauen"
                accentWord="für Frauen"
                className="mb-4"
              />
              <p className="mx-auto mb-8 max-w-2xl text-center text-lg leading-relaxed text-charcoal-700">
                Muslimin e.V. ist ein muslimischer Frauen- und Mädchenverein in
                Berlin, der sich an den Lehren der Ahlul-Bayt (a) orientiert.
              </p>
              <ul className="mx-auto grid max-w-2xl gap-3">
                {ABOUT_BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-sage-700"
                      aria-hidden="true"
                    />
                    <span className="text-lg text-charcoal-700">{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 text-center">
                <Button variant="secondary" asChild>
                  <Link href="/uber-uns">Mehr über uns</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Was zeichnet uns aus? */}
        <SectionBand variant="alternate">
          <section className={SECTION_CONTENT_SPACING}>
            <motion.div variants={itemVariants} className="max-w-6xl mx-auto">
              <SectionHeading
                title="Was zeichnet uns aus?"
                accentWord="uns aus?"
                className="mb-12"
              />
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {FEATURES.map((feature, idx) => (
                  <AnimatedWrapper
                    key={feature.title}
                    animation="fade-in-up"
                    delay={idx * 100}
                    className="h-full"
                  >
                    <FeatureCard {...feature} />
                  </AnimatedWrapper>
                ))}
              </div>
            </motion.div>
          </section>
        </SectionBand>

        {/* Unsere Kernziele */}
        <section className={SECTION_CONTENT_SPACING}>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto max-w-5xl"
          >
            <SectionHeading
              title="Unsere Kernziele"
              subtitle="Wofür wir uns jeden Tag einsetzen."
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_GOALS.map((goal, idx) => (
                <div
                  key={goal.title}
                  className="rounded-xl border border-sand-300 bg-white p-6 text-left shadow-sm"
                >
                  <span className="text-sm font-bold text-clay-500">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-charcoal-800">
                    {goal.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {goal.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Veranstaltungen — real image + trust metrics */}
        <section className={SECTION_CONTENT_SPACING}>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="rounded-2xl border border-sand-300/60 bg-white overflow-hidden shadow-[0_4px_20px_-6px_rgba(156,96,77,0.12)]">
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto">
                  <Image
                    src="/images/veranstaltungen/veranstaltung-januar-2026-2.jpg"
                    alt="Veranstaltung und Begegnung – Muslimin e.V."
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h2 className="text-2xl md:text-3xl font-bold text-charcoal-800 mb-4 leading-tight">
                    Veranstaltungen, die bewegen
                  </h2>
                  <p className="text-charcoal-700 leading-relaxed mb-8">
                    Von Vorträgen und Workshops bis zu unserer jährlichen
                    Herbstkonferenz — unsere Angebote schaffen Raum für echte
                    Begegnung, gemeinsames Lernen und neue Verbindungen.
                  </p>
                  <div className="space-y-3">
                    {[
                      "100+ Veranstaltungen seit Gründung",
                      "Bis zu 500 Gäste pro Event",
                      "60+ aktive Mitglieder",
                    ].map((metric) => (
                      <div key={metric} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-sage-700 flex-shrink-0" />
                        <span className="text-charcoal-700">{metric}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Button variant="secondary" asChild>
                      <Link href="/veranstaltungen">Zu den Veranstaltungen</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Charity-Projekte */}
        <SectionBand variant="alternate">
          <section className={SECTION_CONTENT_SPACING}>
            <motion.div
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mx-auto max-w-6xl"
            >
              <SectionHeading
                title="Unsere Charity-Projekte"
                accentWord="Charity-Projekte"
                subtitle="Gemeinsam helfen wir dort, wo Hilfe gebraucht wird."
              />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                {CHARITY_PROJECTS.map((project) => {
                  const Icon = CHARITY_ICONS[project.id];
                  return (
                    <Link
                      key={project.id}
                      href={`/spenden#${project.id}`}
                      className="group flex h-full flex-col rounded-xl border border-sand-300 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-clay-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2"
                    >
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-clay-50 text-clay-600 ring-1 ring-clay-200">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-charcoal-800">
                        {project.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-600">
                        {project.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-clay-600">
                        Jetzt spenden
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </section>
        </SectionBand>

        {/* Final CTA Section */}
        <SectionDivider variant="accent-line" className="mb-0" />
        <section className={SECTION_CTA_SPACING}>
          <motion.div
            variants={itemVariants}
            className={`max-w-4xl mx-auto px-8 py-12 md:px-12 md:py-16 text-center relative overflow-hidden ${CLOSING_SECTION_SURFACE_CLASS}`}
          >
            <DecorativeAccents preset="closing" />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                Werde Teil unserer Gemeinschaft
              </h2>
              <p className="text-lg mb-8 text-cream-200 max-w-2xl mx-auto leading-relaxed">
                Schwesternschaft, die trägt. Glaube, der verbindet. Ein Raum für
                dich und deine Entwicklung.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
                <motion.div {...hoverButton} className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    asChild
                    className="w-full sm:w-auto bg-clay-500 hover:bg-clay-600 text-white"
                  >
                    <Link href="/mitglied-werden">Jetzt Mitglied werden</Link>
                  </Button>
                </motion.div>
                <motion.div {...hoverButton} className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="w-full sm:w-auto border-cream-200 text-cream-100 hover:bg-sage-600"
                  >
                    <Link href="/spenden">Uns unterstützen</Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </motion.main>
  );
}
