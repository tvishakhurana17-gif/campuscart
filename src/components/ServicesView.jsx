import { ArrowRight, ArrowLeftRight, CalendarClock, CheckCircle2, Gift, ShoppingBag } from 'lucide-react';
import { PROBLEM_BRIDGE, SERVICES_META } from '../data/business';

const SERVICE_ICONS = {
  BUY: ShoppingBag,
  RENT: CalendarClock,
  EXCHANGE: ArrowLeftRight,
  DONATE: Gift,
};

export default function ServicesView({ onExploreService }) {
  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="section-kicker">01 · WHAT MAKES CAMPUSCART DIFFERENT</div>
        <h1 className="section-heading">Four Services Built for Campus Life</h1>
        <p className="section-lead">
          Rather than being just another classifieds board, CampusCart organises every student
          handover at IIT Delhi into four dedicated flows—from semester-long rentals to zero-fee
          fresher donations.
        </p>
      </div>

      {/* 4 Services Grid */}
      <div className="grid-4">
        {SERVICES_META.map((srv) => {
          const Icon = SERVICE_ICONS[srv.id];
          return (
            <div
              key={srv.id}
              className="surface-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className={`service-tag ${srv.id}`}>{srv.shortLabel}</span>
                  <Icon size={18} style={{ color: srv.accent }} />
                </div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700 }}>
                  {srv.label}
                </h2>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: srv.accent }}>
                  {srv.commission}
                </div>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {srv.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                  {srv.examples.map((ex) => (
                    <span
                      key={ex}
                      style={{
                        fontSize: '11px',
                        padding: '4px 8px',
                        borderRadius: '5px',
                        background: '#111114',
                        border: '1px solid var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="secondary-btn"
                style={{ width: '100%' }}
                onClick={() => onExploreService(srv.id)}
              >
                Browse {srv.label} <ArrowRight size={13} />
              </button>
            </div>
          );
        })}
      </div>

      {/* The Problem We're Solving: Fresher vs Final-Year Bridge */}
      <div className="grid-2">
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="section-kicker">THE PROBLEM WE&apos;RE SOLVING</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700 }}>
            First-Year Fresher Checklist
          </h2>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Buying every semester essential brand new costs upwards of ₹28,000. On CampusCart,
            incoming IIT Delhi students source all six directly from verified hostel seniors:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {PROBLEM_BRIDGE.fresherNeeds.map((need) => (
              <div
                key={need}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 11px',
                  borderRadius: '7px',
                  background: '#111114',
                  border: '1px solid var(--border-hairline)',
                  fontSize: '12.5px',
                }}
              >
                <CheckCircle2 size={14} style={{ color: '#4ade80', flexShrink: 0 }} />
                <span>{need}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="section-kicker">THE BRIDGE</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700 }}>
              Final-Year Hostel Surplus → Verified Reuse
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {PROBLEM_BRIDGE.seniorReality} CampusCart verifies both students with their IIT Delhi
              Entry Number and pairs them within walking distance on campus.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {PROBLEM_BRIDGE.campusImpact.map((stat) => (
              <div
                key={stat.label}
                style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: '#111114',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '20px', fontWeight: 700 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 600, marginTop: '2px' }}>{stat.label}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
