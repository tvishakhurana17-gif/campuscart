import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  formatHostelLabel,
  IITD_HOSTELS,
  validateIITDEmail,
} from '../utils/validation';

export default function AuthModal({ isOpen, onClose, onVerifySuccess }) {
  const [step, setStep] = useState('EMAIL'); // 'EMAIL' | 'OTP'
  const [emailInput, setEmailInput] = useState('');
  const [hostel, setHostel] = useState(IITD_HOSTELS[0]); // Nilgiri Hostel
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setTimeout(() => setResendCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCooldown]);

  if (!isOpen) return null;

  const emailCheck = validateIITDEmail(emailInput);

  const issueOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput('');
    setResendCooldown(30);
    setStep('OTP');
    setErrorMsg('');
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!emailCheck.valid) {
      setErrorMsg(emailCheck.error);
      return;
    }
    issueOtp();
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otpInput.trim() !== generatedOtp) {
      setErrorMsg('Incorrect OTP. Please enter the 6-digit code sent to your IIT Delhi email.');
      return;
    }

    const derived = emailCheck.derived;
    onVerifySuccess({
      email: emailCheck.email,
      kerberosId: derived.kerberosId,
      entryNumber: derived.entryNumber,
      deptCode: derived.deptCode,
      deptName: derived.deptName,
      admissionYear: derived.yearNum,
      hostel,
    });
    setStep('EMAIL');
    setOtpInput('');
    setGeneratedOtp('');
    setErrorMsg('');
    onClose();
  };

  const handleDemoFill = () => {
    setEmailInput('am1261151@am.iitd.ac.in');
    setHostel('Nilgiri Hostel');
    setErrorMsg('');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4ade80',
                marginBottom: '6px',
              }}
            >
              <ShieldCheck size={13} />
              IIT DELHI EXCLUSIVE · EMAIL OTP
            </div>
            <h2
              id="auth-modal-title"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '21px',
                fontWeight: 700,
              }}
            >
              {step === 'EMAIL' ? 'Sign in with IIT Delhi Email' : 'Verify Campus Email OTP'}
            </h2>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {step === 'EMAIL'
                ? 'We only send OTPs to verified addresses ending in iitd.ac.in.'
                : `Enter the 6-digit OTP sent to ${emailCheck.email}`}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign in dialog"
            style={{
              padding: '6px',
              borderRadius: '6px',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {step === 'EMAIL' ? (
          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '6px',
                }}
              >
                <label htmlFor="iitd-email" className="field-label" style={{ marginBottom: 0 }}>
                  IIT Delhi Email ID
                </label>
                <button
                  type="button"
                  onClick={handleDemoFill}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '10.5px',
                    color: '#a3b18a',
                  }}
                >
                  <Sparkles size={11} />
                  Fill am1261151@am.iitd.ac.in
                </button>
              </div>

              <input
                id="iitd-email"
                type="email"
                className="field-input mono"
                style={{ letterSpacing: '0.02em' }}
                value={emailInput}
                onChange={(e) => {
                  setEmailInput(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="am1261151@am.iitd.ac.in"
                autoFocus
              />

              {/* Live derived Entry Number preview */}
              {emailCheck.valid && emailCheck.derived && (
                <div
                  style={{
                    marginTop: '8px',
                    padding: '9px 11px',
                    borderRadius: '7px',
                    background: 'rgba(74, 222, 128, 0.08)',
                    border: '1px solid rgba(74, 222, 128, 0.28)',
                    fontSize: '12px',
                    color: '#86efac',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={14} />
                    {emailCheck.derived.deptName}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#f4f4f6' }}>
                    Entry No: {emailCheck.derived.entryNumber}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="iitd-hostel" className="field-label">
                Hostel Residence (For On-Campus Handover)
              </label>
              <select
                id="iitd-hostel"
                className="field-input"
                value={hostel}
                onChange={(e) => setHostel(e.target.value)}
              >
                {IITD_HOSTELS.map((h) => (
                  <option key={h} value={h}>
                    {formatHostelLabel(h)}
                  </option>
                ))}
              </select>
            </div>

            {errorMsg && (
              <div
                role="alert"
                style={{
                  padding: '10px 12px',
                  borderRadius: '7px',
                  background: 'rgba(251, 113, 133, 0.1)',
                  border: '1px solid rgba(251, 113, 133, 0.35)',
                  color: '#fda4af',
                  fontSize: '12px',
                  lineHeight: 1.4,
                }}
              >
                {errorMsg}
              </div>
            )}

            <button type="submit" className="primary-btn">
              <Send size={14} />
              Send OTP to IITD Email
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {/* Simulated Campus Webmail Inbox Preview */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                background: 'rgba(96, 165, 250, 0.08)',
                border: '1px solid rgba(96, 165, 250, 0.3)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  color: '#93c5fd',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Mail size={13} />
                  IITD WEBMAIL DISPATCHED
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOtpInput(generatedOtp);
                    setErrorMsg('');
                  }}
                  style={{ color: '#f4f4f6', textDecoration: 'underline' }}
                >
                  Auto-fill OTP
                </button>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                Your CampusCart verification OTP is:{' '}
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '15px', color: '#f4f4f6', letterSpacing: '0.14em' }}>
                  {generatedOtp}
                </strong>
              </div>
              {emailCheck.derived && (
                <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                  Linked Entry No.:{' '}
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#86efac' }}>
                    {emailCheck.derived.entryNumber}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="iitd-otp" className="field-label">
                6-Digit Verification OTP
              </label>
              <input
                id="iitd-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="field-input mono"
                style={{ fontSize: '18px', letterSpacing: '0.28em', textAlign: 'center' }}
                value={otpInput}
                onChange={(e) => {
                  setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                  setErrorMsg('');
                }}
                placeholder="••••••"
                autoFocus
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                style={{
                  padding: '10px 12px',
                  borderRadius: '7px',
                  background: 'rgba(251, 113, 133, 0.1)',
                  border: '1px solid rgba(251, 113, 133, 0.35)',
                  color: '#fda4af',
                  fontSize: '12px',
                }}
              >
                {errorMsg}
              </div>
            )}

            <button type="submit" className="primary-btn" disabled={otpInput.length < 6}>
              <KeyRound size={14} />
              Verify OTP &amp; Continue
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px' }}>
              <button
                type="button"
                onClick={() => {
                  setStep('EMAIL');
                  setErrorMsg('');
                }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: 'var(--text-secondary)' }}
              >
                <ArrowLeft size={13} />
                Change email
              </button>

              <button
                type="button"
                disabled={resendCooldown > 0}
                onClick={issueOtp}
                style={{
                  color: resendCooldown > 0 ? 'var(--text-muted)' : 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                }}
              >
                {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
