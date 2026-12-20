import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import CTABand from "@/components/CTABand";
import { QueensStatistics, QueensCaregiverResources, QueensFaqs } from "@/components/QueensEnhancements";
import ContentSections from "@/components/ContentSections";
import StitchDivider from "@/components/StitchDivider";
import { boroughs, getBorough } from "@/lib/boroughs";
import { getCombo } from "@/lib/comboPages";
import { filled } from "@/lib/content";
import { resolveRelatedCards } from "@/lib/related";
import { services } from "@/lib/services";
import { technologies } from "@/lib/technology";
import { site } from "@/lib/site";

interface Props {
  params: Promise<{ borough: string }>;
}

export function generateStaticParams() {
  return boroughs.map((b) => ({ borough: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough: slug } = await params;
  const borough = getBorough(slug);
  if (!borough) return {};
  return {
    title: filled(borough.seoTitle)
      ? { absolute: filled(borough.seoTitle)! }
      : `${borough.headline} — House Calls by a Wound Specialist`,
    description:
      filled(borough.seoDescription) ?? `${borough.intro.slice(0, 155)}…`,
    alternates: { canonical: `/service-areas/${borough.slug}` },
  };
}

export default async function BoroughPage({ params }: Props) {
  const { borough: slug } = await params;
  const borough = getBorough(slug);
  if (!borough) notFound();

  const where = `lib/boroughs.ts → "${borough.slug}"`;
  const isQueens = borough.slug === "queens";
  const displayedServices = isQueens
    ? [...services].sort((a, b) => Number(b.slug === "pressure-injuries") - Number(a.slug === "pressure-injuries"))
    : services;
  const relatedCards = resolveRelatedCards({
    where,
    custom: borough.relatedCards,
    defaults: services,
    count: 4,
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${site.name} — ${borough.name}`,
    url: `${site.url}/service-areas/${borough.slug}`,
    telephone: site.phone,
    parentOrganization: { "@id": `${site.url}/#organization` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: borough.geoName,
      containsPlace: [
        ...(borough.counties ?? []).map((c) => ({
          "@type": "AdministrativeArea",
          name: `${c} County, NJ`,
        })),
        ...borough.neighborhoods.map((n) => ({
          "@type": "Place",
          name: n,
        })),
      ],
    },
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: `${site.url}/service-areas` },
      { "@type": "ListItem", position: 3, name: borough.name },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, breadcrumbLd]) }}
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/service-areas">Service Areas</Link>
            <span aria-hidden="true">/</span>
            <span>{borough.name}</span>
          </nav>
          <span className="eyebrow">Service area</span>
          <h1>{borough.headline}</h1>
          <p className="section-lede">{borough.intro}</p>
          {isQueens && (
            <div className="hero-actions queens-hero-cta">
              <a href={`tel:${site.phoneHref}`} className="btn btn-primary">Call {site.phone}</a>
              <Link href="/contact" className="btn btn-ghost">Request a Queens Visit</Link>
            </div>
          )}
          <div className="hood-chips">
            {borough.neighborhoods.map((n) => (
              <span key={n} className="hood-chip">
                {n}
              </span>
            ))}
          </div>
          {borough.counties && (
            <p className="county-line">
              <strong>Every county covered:</strong>{" "}
              {borough.counties.map((c) => `${c}`).join(" · ")}
            </p>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <Reveal>
            <span className="eyebrow">Why house calls here</span>
            <h2 className="section-title">Built for how {borough.name} actually lives.</h2>
            <p className="section-lede">{borough.whyHouseCalls}</p>
            <div className="hero-actions">
              <a href={`tel:${site.phoneHref}`} className="btn btn-primary">
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn btn-ghost">
                Request a {borough.name} Visit
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <aside className="aside-card" style={{ position: "static" }}>
              <h3>{isQueens ? "Advanced Wound Care Services Available in Queens" : `Every service, available in ${borough.name}`}</h3>
              <div className="aside-links">
                {displayedServices.map((s) => {
                  const combo = getCombo(s.slug, borough.slug);
                  return (
                    <Link
                      key={s.slug}
                      href={
                        combo
                          ? `/services/${s.slug}/${borough.slug}`
                          : `/services/${s.slug}`
                      }
                    >
                      {s.shortName} →
                    </Link>
                  );
                })}
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      {isQueens && <QueensStatistics />}

      {isQueens && <QueensCaregiverResources />}

      {/* Complex & non-healing wounds — local intent + link into the pillar */}
      <section className="section section-night">
        <div className="container grid-2">
          <Reveal>
            <span className="eyebrow">Complex &amp; non-healing wounds</span>
            <h2 className="section-title">
              A wound that won&apos;t heal in {borough.name}?
            </h2>
            <p className="section-lede">
              When a wound in {borough.name} has stalled for weeks or months, Apollo Wound
              Care brings advanced technology to the bedside — non-contact UltraMIST®
              ultrasound, amniotic allografts and antimicrobial matrix — matched to the
              reason it stopped closing.
            </p>
            <div className="hero-actions">
              <Link href="/non-healing-wounds" className="btn btn-gold">
                Our non-healing wound program
              </Link>
              <Link href="/technology" className="btn btn-ghost">
                See the technology
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <aside className="aside-card" style={{ position: "static" }}>
              <h3>Advanced modalities in {borough.name}</h3>
              <div className="aside-links">
                {technologies.map((t) => (
                  <Link key={t.slug} href={`/technology/${t.slug}`}>
                    {t.shortName} →
                  </Link>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <ContentSections sections={borough.contentSections} where={where} />

      <section className="section section-tint">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Most requested in {borough.name}</span>
            <h2 className="section-title">{isQueens ? "Common Wounds and Treatments We Help With" : "Common reasons neighbors call us."}</h2>
          </Reveal>
          <div className="grid-cards">
            {relatedCards.map((card, i) => (
              <Reveal key={card.key} delay={i * 0.06}>
                <Link href={card.href} className="card service-card">
                  <ServiceIcon icon={card.icon} />
                  <h3>{card.heading}</h3>
                  <p>{card.description}</p>
                  <span className="card-link">
                    Learn more <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: "4rem" }}>
            <StitchDivider />
          </div>
        </div>
      </section>

      {isQueens && <QueensFaqs />}

      <CTABand
        title={`Need wound care in ${borough.name} this week?`}
        copy={isQueens
          ? "Contact Apollo Wound Care to discuss your loved one’s needs and arrange an in-home evaluation. Our team will review your situation and discuss the next available appointment."
          : "Call now and we'll find the earliest visit that fits your schedule — urgent wounds are prioritized."}
      />
    </>
  );
}
