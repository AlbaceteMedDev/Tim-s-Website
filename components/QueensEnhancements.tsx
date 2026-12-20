import Link from "next/link";
import Reveal from "@/components/Reveal";
import FaqAccordion from "@/components/FaqAccordion";
import { site } from "@/lib/site";
import type { Faq } from "@/lib/faqs";

/** Queens-specific research and community resources. Shared clinical messaging may be reused on other borough pages. */
const stats = [
  {
    value: "399K+",
    label: "Queens residents age 65+",
    date: "2023",
    note: "Up 35.9% over the previous decade",
    url: "https://nycfuture.org/research/the-emerging-financial-security-crisis-facing-nycs-older-adults",
  },
  {
    value: "46.8%",
    label: "Queens residents age 75+ reporting a disability",
    date: "2020–2024",
    note: "Any reported disability, not only difficulty walking",
    url: "https://usafacts.org/answers/how-many-people-have-a-disability/county/queens-county-ny/",
  },
  {
    value: "141K+",
    label: "Queens residents with difficulty walking or climbing stairs",
    date: "2023",
    note: "Residents of all ages",
    url: "https://disabilityexchange.org/states/new-york/queens-county/",
  },
];

const resources = [
  {
    title: "Sunnyside Community Services",
    description: "Offers caregiver counseling, support groups, long-term care planning, and respite services for Queens families, including options for temporary in-home assistance.",
    url: "https://scsny.org/programs/care-nyc/",
  },
  {
    title: "Services Now for Adult Persons (SNAP)",
    description: "Provides caregiver support in eastern and southeastern Queens, including counseling, respite, benefits assistance, and possible help with certain medical supplies and caregiving expenses.",
    url: "https://snapqueens.org/programs/caregiver",
  },
  {
    title: "Catholic Charities Brooklyn and Queens",
    description: "Provides case management for homebound seniors, including assistance with benefits, home-care referrals, meal delivery, and caregiver support to help older adults remain safely at home.",
    url: "https://www.ccbq.org/service/case-management-for-homebound-seniors/",
  },
  {
    title: "Willing Hearts, Helpful Hands",
    description: "Connects family caregivers in Queens with trained volunteers who provide respite assistance, giving caregivers time to attend to their own needs and responsibilities.",
    url: "https://www.willingheartshelpfulhands.org/services/about-whhh",
  },
  {
    title: "NY Connects — Queens",
    description: "Helps Queens residents and families navigate long-term care options, apply for benefits, and find home-care services and other community resources.",
    url: "https://www.nyc.gov/site/dfta/services/ny-connects.page",
  },
];

/** Draft answers for Tim to review; five questions and ordering were approved in planning. */
const queensFaqs: Faq[] = [
  {
    question: "Does Medicare cover in-home wound care in Queens?",
    answer: "Apollo Wound Care accepts Original Medicare. In-home visits and eligible procedures are billed under Medicare Part B, but coverage depends on the treatment, medical necessity, and applicable Medicare requirements. Apollo does not currently accept Medicare Advantage or other private insurance plans. Contact our team to discuss your coverage and payment options.",
  },
  {
    question: "Can Apollo treat advanced pressure injuries (bedsores) at home?",
    answer: "Yes. Apollo treats pressure injuries, including advanced wounds that may require debridement, specialized dressings, or other therapies. A clinician evaluates the wound and the patient’s overall needs before recommending treatment. Care is provided in the home, with coordination among family members and other care providers when appropriate.",
  },
  {
    question: "Can Apollo work with my existing home health nurses?",
    answer: "Yes. Apollo’s clinicians can assess the wound, develop a treatment plan, and coordinate with existing physicians and home health nurses. Home health staff may handle routine dressing changes between Apollo visits according to appropriate clinical orders and the care plan.",
  },
  {
    question: "How often will Apollo visit, and who handles wound care between visits?",
    answer: "Visit frequency depends on the wound and treatment plan; advanced wound care visits are not necessarily daily. When home health nursing or other caregivers are involved, they may assist with dressing changes and ongoing care between visits. Apollo’s team can discuss follow-up schedules, care coordination, and supply needs during the evaluation.",
  },
  {
    question: "How do I arrange an in-home wound care visit in Queens?",
    answer: "Patients, family members, physicians, and home health agencies can contact Apollo Wound Care directly to request a visit. The team will review the situation, explain next steps, and discuss the next available appointment.",
  },
];

export function QueensStatistics() {
  return (
    <section className="section queens-statistics" aria-label="Queens older adults and mobility">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Queens by the numbers</span>
          <div className="queens-stats-grid">
            {stats.map((stat) => (
              <article className="queens-stat-card" key={stat.label}>
                <p className="queens-stat-value">{stat.value}</p>
                <a href={stat.url} target="_blank" rel="noopener noreferrer" className="queens-stat-label">
                  {stat.label} <span aria-hidden="true">↗</span>
                </a>
                <p className="queens-stat-date">{stat.date}</p>
                <p className="queens-stat-note">{stat.note}</p>
              </article>
            ))}
          </div>
          <div className="queens-stats-context">
            <h3>Why this matters for wound care in Queens</h3>
            <p>Queens has a large and growing older population, including many residents facing mobility challenges. A <a href="https://www.nyc.gov/assets/dfta/downloads/pdf/reports/2026-2-10-APPENDIX-G-QUEENS-RESULTS.pdf" target="_blank" rel="noopener noreferrer">NYC Aging survey</a> found that Queens respondents were nearly twice as likely as respondents citywide to cite difficulty traveling to an older adult center.</p>
            <p>For seniors with serious pressure injuries or other non-healing wounds, traveling to repeated medical appointments can be especially difficult. Apollo Wound Care brings advanced wound treatment directly to their homes, reducing the need for trips to a clinic.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function QueensCaregiverResources() {
  return (
    <>
      <section className="section queens-caregiver-section">
        <div className="container">
          <Reveal className="queens-copy">
            <span className="eyebrow">For families and caregivers</span>
            <h2 className="section-title">Bringing a loved one home with a serious wound?</h2>
            <p>When a loved one returns home from the hospital or rehabilitation with a serious wound, knowing what to do next can feel overwhelming. You may be facing unfamiliar treatments, questions about wound care supplies, and concerns about whether the wound is healing properly.</p>
            <p>Apollo Wound Care helps families navigate these challenges by bringing advanced wound care directly to the patient’s home.</p>
            <p><strong>Here’s what you can expect:</strong></p>
            <ul className="queens-care-list">
              <li><strong>A thorough wound assessment.</strong> We evaluate the wound, its condition, and the patient’s needs to determine an appropriate course of care.</li>
              <li><strong>An individualized treatment plan.</strong> Depending on the wound, treatment may include debridement, advanced wound dressings, wound VAC therapy, or other specialized treatments.</li>
              <li><strong>Ongoing care and coordination.</strong> We monitor healing progress, work with existing home health nurses when appropriate, and help families navigate wound care supplies and follow-up needs.</li>
            </ul>
            <p>Our goal is to provide consistent, attentive wound care while giving families a knowledgeable resource to turn to with questions and concerns.</p>
          </Reveal>
        </div>
      </section>
      <section className="section section-tint queens-resources-section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Support beyond wound care</span>
            <h2 className="section-title">Local Resources for Queens Caregivers</h2>
            <p className="section-lede">Caring for a loved one with a serious wound often involves more than medical treatment. From arranging help at home to managing everyday needs, Queens families have several local organizations they can turn to for additional support.</p>
            <div className="queens-resource-grid">
              {resources.map((resource) => (
                <article className="queens-resource-card" key={resource.title}>
                  <h3><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title} <span aria-hidden="true">↗</span></a></h3>
                  <p>{resource.description}</p>
                </article>
              ))}
            </div>
            <p className="queens-disclaimer">Programs, eligibility, and services may change. Contact each organization directly to confirm current availability.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function QueensFaqs() {
  return (
    <section className="section queens-faq-section">
      <div className="container">
        <Reveal>
          <span className="eyebrow">Answers for Queens families</span>
          <h2 className="section-title">Questions About In-Home Wound Care in Queens</h2>
          <div className="queens-faq-accordion">
            <FaqAccordion faqs={queensFaqs} />
          </div>
          <div className="queens-faq-actions">
            <p>Ready to discuss a visit? <a href={`tel:${site.phoneHref}`}>Call {site.phone}</a> or <Link href="/contact">contact Apollo Wound Care online</Link>.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
