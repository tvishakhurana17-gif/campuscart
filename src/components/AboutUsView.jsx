import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { formatHostelLabel, IITD_HOSTELS } from '../utils/validation';
import { PROBLEM_BRIDGE } from '../data/business';

const CAMPUS_FAQS = [
  {
    q: 'Why is CampusCart restricted only to IIT Delhi students?',
    a: 'Open marketplaces are full of outside brokers, spam, and unsafe off-campus meetups. By verifying every user with an OTP sent exclusively to an IIT Delhi email ending with iitd.ac.in (e.g. am1261151@am.iitd.ac.in), every buyer, seller, renter, and donor is a verified campus peer.',
  },
  {
    q: 'How does my IIT Delhi email map to my Entry Number?',
    a: 'Once your IITD email is verified via OTP, CampusCart automatically derives your Entry Number from your Kerberos ID—for example, am1261151@am.iitd.ac.in (dept am1, year 26, roll 1151) maps to Entry Number 2026AM11151.',
  },
  {
    q: 'Is posting an item on CampusCart free?',
    a: 'Yes! Basic listings for Buy & Sell, Rent, Exchange, and Donate are completely free (₹0) to post so every student can list without barriers. Sellers only pay an optional ₹49 fee if they choose a 7-day Featured Bento Boost, plus a small commission on completed sales (2%) or rentals (5%).',
  },
  {
    q: 'How do Rent, Exchange, and Donate work differently from Buy & Sell?',
    a: 'Buy & Sell is for permanent resale (like a mini-fridge or bicycle). Rent lets you borrow cameras, scientific calculators, or sports gear per day/week/semester. Exchange enables zero-cash swaps (e.g. Semester 1 textbooks for Semester 2 books) at ₹0 platform fee. Donate lets graduating seniors give usable items like lab coats to first-year students for free.',
  },
  {
    q: 'Where do pickups and handovers take place?',
    a: 'Handovers happen right inside IIT Delhi—typically at the seller’s hostel guard desk (e.g. Nilgiri, Kumaon, Satpura, Kailash) or common campus spots like the Lecture Hall Complex (LHC) courtyard or SAC.',
  },
  {
    q: 'What happens if an item has an issue or a rental is delayed?',
    a: 'You can open a ticket directly from the Contact & Support page using your Order Code (e.g. CC-XXXXXX) or Listing ID. Because every user is verified via their Entry Number and hostel, our campus operations desk mediates disputes quickly.',
  },
];

export default function AboutUsView({ onOpenAuth, user, onNavigate }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="page-container">
      {/* Hero Story Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="section-kicker">ABOUT US · YOUR CAMPUS. YOUR MARKETPLACE.</div>
        <h1 className="section-heading">The Idea Behind CampusCart</h1>
        <p className="section-lead">
          CampusCart was born out of a simple observation on campus every August and May:
          first-year students spend tens of thousands of rupees buying brand-new essentials, while
          graduating final-year students leave those exact same items unused in their hostel rooms.
        </p>
      </div>

      {/* The Story: Problem -> Bridge -> Solution */}
      <div className="grid-2">
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fde68a' }}>
            <Lightbulb size={18} />
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Why We Built CampusCart for IIT Delhi
            </h2>
          </div>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            Imagine arriving at IIT Delhi as a first-year student. You immediately need second-hand
            textbooks, a scientific calculator, a lab coat, a bicycle, a hostel room lamp, and a
            mini-fridge. Buying everything new is expensive—yet just two hostels away, a final-year
            senior has all of them sitting idle before convocation.
          </p>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
            CampusCart bridges that gap with four purposeful services—<strong>Buy &amp; Sell</strong>,{' '}
            <strong>Rent</strong>, <strong>Exchange</strong>, and <strong>Donate</strong>—across all 17
            IIT Delhi hostels (13 UG hostels plus 4 dedicated PG/Ph.D. hostels).
          </p>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
            <button type="button" className="secondary-btn" onClick={() => onNavigate('SHOP')}>
              Explore Marketplace <ArrowRight size={13} />
            </button>
            <button type="button" className="secondary-btn" onClick={() => onNavigate('SERVICES')}>
              See 4 Core Services <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80' }}>
              <ShieldCheck size={18} />
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                Verified by IITD Email OTP · 17 Hostels
              </h2>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Every account is verified via an OTP sent strictly to an address ending in{' '}
              <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                iitd.ac.in
              </strong>
              , automatically resolving your Entry Number:
            </p>
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                background: '#111114',
                border: '1px solid var(--border-hairline)',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <span style={{ color: '#93c5fd' }}>am1261151@am.iitd.ac.in</span>
              <span style={{ color: '#4ade80', fontWeight: 700 }}>→ 2026AM11151</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {PROBLEM_BRIDGE.campusImpact.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: '#111114',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '18px', fontWeight: 700 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)' }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {!user && (
            <button type="button" className="primary-btn" onClick={onOpenAuth}>
              Verify Your IITD Email via OTP
            </button>
          )}
        </div>
      </div>

      {/* Hostel Network */}
      <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Building2 size={17} style={{ color: '#a3b18a' }} />
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700 }}>
            Connected IIT Delhi Hostels
          </h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
          {IITD_HOSTELS.map((h) => (
            <span
              key={h}
              style={{
                fontSize: '11.5px',
                padding: '5px 10px',
                borderRadius: '6px',
                background: '#111114',
                border: '1px solid var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              {formatHostelLabel(h)}
            </span>
          ))}
        </div>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
          Note: Sahyadri &amp; Nalanda house M.Tech, M.Sc., MBA, and Ph.D. scholars, while Dronagiri &amp; Saptagiri are designated strictly for PG and Ph.D. students.
        </p>
      </div>

      {/* FAQs Accordion Dropdown */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <div className="section-kicker" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HelpCircle size={13} />
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, marginTop: '4px' }}>
              Everything You Need to Know
            </h2>
          </div>

          <button type="button" className="secondary-btn" onClick={() => onNavigate('CONTACT')}>
            <Sparkles size={13} />
            Still Need Help? Contact Support
          </button>
        </div>

        <div className="faq-list">
          {CAMPUS_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(index)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={17}
                    style={{
                      flexShrink: 0,
                      transition: 'transform 0.2s ease',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      color: isOpen ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  />
                </button>
                {isOpen && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
