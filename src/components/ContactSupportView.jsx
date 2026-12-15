import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  LifeBuoy,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from 'lucide-react';

const ISSUE_CATEGORIES = [
  'Order / Pickup Handover Issue',
  'Rental Deposit or Late Return',
  'IITD Email / OTP Verification Help',
  'Report Misleading or Counterfeit Listing',
  'Payment / Commission Query',
  'Hostel Reuse Drive Partnership',
  'Student Business Advertisement Inquiry',
];

const QUICK_RESOLUTION_GUIDES = [
  {
    title: 'Item condition differs at hostel pickup?',
    steps: 'Do not complete the handover. Raise an Order Issue ticket below with your Order Code (CC-XXXXXX) so our SAC campus desk cancels the hold and refunds any fee.',
  },
  {
    title: 'Rental item return delayed?',
    steps: 'Both students are Entry Number verified. Contact the renter via their hostel desk first; if unresolved after 12 hours, submit an Urgent ticket for hostel warden escalation.',
  },
  {
    title: 'Not receiving your CampusCart verification OTP?',
    steps: 'OTPs are only issued to IIT Delhi emails ending with iitd.ac.in (for example, am1261151@am.iitd.ac.in). Once verified, your Entry Number (e.g. 2026AM11151) is linked automatically.',
  },
];

export default function ContactSupportView({ user, tickets, onCreateTicket, onResolveTicket, onNotify }) {
  const [entryNumber, setEntryNumber] = useState(user?.entryNumber || '');
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0]);
  const [referenceId, setReferenceId] = useState('');
  const [priority, setPriority] = useState('NORMAL');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) {
      onNotify('Please describe the issue so our IITD support desk can help.');
      return;
    }

    const newTicket = {
      id: `SUP-${Math.floor(1000 + Math.random() * 9000)}`,
      entryNumber: (entryNumber || user?.entryNumber || 'GUEST').toUpperCase(),
      category,
      referenceId: referenceId.trim() || 'N/A',
      priority,
      description: description.trim(),
      status: 'OPEN',
      createdAt: 'Just now',
    };

    onCreateTicket(newTicket);
    setDescription('');
    setReferenceId('');
    onNotify(`Support ticket ${newTicket.id} created! Campus desk will respond shortly.`);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="section-kicker" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <LifeBuoy size={13} style={{ color: '#4ade80' }} />
          CONTACT &amp; ISSUE RESOLUTION CENTER
        </div>
        <h1 className="section-heading">CampusCart Support · IIT Delhi</h1>
        <p className="section-lead">
          Facing an issue with a hostel pickup, rental deposit, Entry Number verification, or
          listing? Submit a tracked support ticket or use our instant resolution guides below.
        </p>
      </div>

      {/* Main Grid: Support Ticket Form + Desk & Quick Guides */}
      <div className="grid-2">
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '19px', fontWeight: 700 }}>
              Raise a Support Ticket
            </h2>
            {user && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10.5px',
                  color: '#4ade80',
                }}
              >
                <ShieldCheck size={13} />
                {user.entryNumber}
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label htmlFor="sup-entry" className="field-label">IITD Entry Number</label>
                <input
                  id="sup-entry"
                  type="text"
                  className="field-input mono"
                  value={entryNumber}
                  onChange={(e) => setEntryNumber(e.target.value.toUpperCase())}
                  placeholder="2026AM11151"
                  maxLength={11}
                />
              </div>

              <div>
                <label htmlFor="sup-ref" className="field-label">Order / Listing ID (Optional)</label>
                <input
                  id="sup-ref"
                  type="text"
                  className="field-input mono"
                  value={referenceId}
                  onChange={(e) => setReferenceId(e.target.value)}
                  placeholder="e.g. CC-482910"
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '10px' }}>
              <div>
                <label htmlFor="sup-cat" className="field-label">Issue Category</label>
                <select
                  id="sup-cat"
                  className="field-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {ISSUE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sup-priority" className="field-label">Urgency</label>
                <select
                  id="sup-priority"
                  className="field-input"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="NORMAL">Normal (24h SLA)</option>
                  <option value="URGENT">Urgent (Same-Day)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="sup-desc" className="field-label">Describe the Issue</label>
              <textarea
                id="sup-desc"
                rows={4}
                className="field-input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share hostel name, item title, and what happened so we can resolve it quickly..."
                required
              />
            </div>

            <button type="submit" className="primary-btn">
              <Send size={14} />
              Submit Support Ticket
            </button>
          </form>
        </div>

        {/* Right Column: Instant Resolution + Campus Operations Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700 }}>
              Quick Issue Resolution Guides
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {QUICK_RESOLUTION_GUIDES.map((g) => (
                <div
                  key={g.title}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    background: '#111114',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                    {g.title}
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.5 }}>
                    {g.steps}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 700 }}>
              IIT Delhi Campus Operations Desk
            </h2>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <MapPin size={15} style={{ color: 'var(--text-primary)', marginTop: '2px', flexShrink: 0 }} />
              <span>Student Activity Centre (SAC) Courtyard, IIT Delhi, Hauz Khas, New Delhi 110016</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13px', color: 'var(--text-secondary)' }}>
              <Mail size={15} style={{ color: 'var(--text-primary)', flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-mono)' }}>support@campuscart.in · iitd@campuscart.in</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Support Ticket Tracker */}
      <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '18px', fontWeight: 700 }}>
            Your Support Tickets ({tickets.length})
          </h2>
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
            Track open campus disputes or mark resolved once settled
          </span>
        </div>

        {tickets.length === 0 ? (
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', padding: '12px 0' }}>
            No support tickets raised yet. Submit the form above if you need assistance.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {tickets.map((t) => {
              const isResolved = t.status === 'RESOLVED';
              return (
                <div
                  key={t.id}
                  style={{
                    padding: '14px',
                    borderRadius: '9px',
                    background: '#111114',
                    border: '1px solid var(--border-hairline)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 700 }}>
                        {t.id}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '10px',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '4px',
                          background: isResolved
                            ? 'rgba(74, 222, 128, 0.14)'
                            : t.priority === 'URGENT'
                              ? 'rgba(251, 113, 133, 0.15)'
                              : 'rgba(251, 191, 36, 0.14)',
                          color: isResolved
                            ? '#4ade80'
                            : t.priority === 'URGENT'
                              ? '#fb7185'
                              : '#fbbf24',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        {isResolved ? <CheckCircle2 size={11} /> : t.priority === 'URGENT' ? <AlertTriangle size={11} /> : <Clock size={11} />}
                        {t.status}
                      </span>
                      <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                        {t.category} · Ref: {t.referenceId} · {t.createdAt}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px' }}>
                      {t.description}
                    </p>
                  </div>

                  {!isResolved && (
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => {
                        onResolveTicket(t.id);
                        onNotify(`Ticket ${t.id} marked as resolved.`);
                      }}
                    >
                      <CheckCircle2 size={13} />
                      Mark Resolved
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
