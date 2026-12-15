export const IITD_DEPARTMENTS = {
  AM: 'Applied Mechanics',
  BB: 'Biochemical Engg. & Biotechnology',
  CE: 'Civil Engineering',
  CH: 'Chemical Engineering',
  CS: 'Computer Science & Engineering',
  EE: 'Electrical Engineering',
  ES: 'Energy Science & Engineering',
  ME: 'Mechanical Engineering',
  MS: 'Materials Science & Engineering',
  MT: 'Mathematics & Computing',
  PH: 'Engineering Physics',
  TT: 'Textile & Fibre Engineering',
};

export const IITD_PG_HOSTELS = [
  'Sahyadri Hostel',
  'Nalanda Hostel',
  'Dronagiri Hostel',
  'Saptagiri Hostel',
];

export const IITD_HOSTELS = [
  'Nilgiri Hostel',
  'Karakoram Hostel',
  'Aravali Hostel',
  'Jwalamukhi Hostel',
  'Kumaon Hostel',
  'Vindhyachal Hostel',
  'Shivalik Hostel',
  'Satpura Hostel',
  'Udaigiri Hostel',
  'Girnar Hostel',
  'Zanskar Hostel',
  'Kailash Hostel',
  'Himadri Hostel',
  ...IITD_PG_HOSTELS,
];

export function formatHostelLabel(hostel) {
  return IITD_PG_HOSTELS.includes(hostel) ? `${hostel} (PG/Ph.D.)` : hostel;
}

export const IITD_EMAIL_REGEX = /^[^\s@]+@([a-z0-9-]+\.)*iitd\.ac\.in$/i;
export const KERBEROS_ENTRY_REGEX = /^([a-z]{2}\d)(\d{2})(\d{4})$/i;
export const KERBEROS_PG_REGEX = /^([a-z]{3})(\d{2})(\d{4})$/i;

export function deriveEntryFromEmail(rawEmail) {
  const email = rawEmail.trim().toLowerCase();
  const atIndex = email.indexOf('@');
  if (atIndex <= 0) return null;

  const localPart = email.slice(0, atIndex);

  // Standard UG / Dual Degree Kerberos ID: e.g. am1261151 -> 2026AM11151
  const ugMatch = localPart.match(KERBEROS_ENTRY_REGEX);
  if (ugMatch) {
    const [, deptRaw, yy, roll] = ugMatch;
    const deptCode = deptRaw.toUpperCase();
    const yearNum = Number(`20${yy}`);
    const deptPrefix = deptCode.slice(0, 2);
    return {
      kerberosId: localPart,
      entryNumber: `20${yy}${deptCode}${roll}`,
      deptCode,
      deptName: `${IITD_DEPARTMENTS[deptPrefix] || 'IITD Dept'} (${deptCode})`,
      yearNum,
      rollPart: roll,
    };
  }

  // PG / PhD Kerberos ID: e.g. csz248012 -> 2024CSZ8012
  const pgMatch = localPart.match(KERBEROS_PG_REGEX);
  if (pgMatch) {
    const [, deptRaw, yy, roll] = pgMatch;
    const deptCode = deptRaw.toUpperCase();
    const yearNum = Number(`20${yy}`);
    const deptPrefix = deptCode.slice(0, 2);
    return {
      kerberosId: localPart,
      entryNumber: `20${yy}${deptCode}${roll}`,
      deptCode,
      deptName: `${IITD_DEPARTMENTS[deptPrefix] || 'IITD PG/Ph.D.'} (${deptCode})`,
      yearNum,
      rollPart: roll,
    };
  }

  // Fallback for alias IITD webmail addresses
  const domainSub = email.slice(atIndex + 1).split('.')[0].toUpperCase();
  const deptCode = domainSub !== 'IITD' ? domainSub.slice(0, 3) : 'IITD';
  return {
    kerberosId: localPart,
    entryNumber: `IITD-${localPart.slice(0, 8).toUpperCase()}`,
    deptCode,
    deptName: 'IIT Delhi Verified',
    yearNum: 2026,
    rollPart: '0000',
  };
}

export function validateIITDEmail(rawEmail) {
  const email = rawEmail.trim().toLowerCase();
  if (!email) {
    return { valid: false, email: '', derived: null, error: 'IIT Delhi email ID is required.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      valid: false,
      email,
      derived: null,
      error: 'Enter a valid email address (e.g. am1261151@am.iitd.ac.in).',
    };
  }
  if (!IITD_EMAIL_REGEX.test(email)) {
    return {
      valid: false,
      email,
      derived: null,
      error: 'OTP can only be sent to an IIT Delhi email ending with iitd.ac.in.',
    };
  }

  const derived = deriveEntryFromEmail(email);
  return {
    valid: true,
    email,
    derived,
    error: null,
  };
}

export function formatINR(amount) {
  if (amount === 0) return 'FREE';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const TRANSACTION_COMMISSION_RATE = 0.02;
export const RENTAL_COMMISSION_RATE = 0.05;

export function calculateOrderFees(items) {
  let buySubtotal = 0;
  let rentSubtotal = 0;
  let exchangeCount = 0;
  let donateCount = 0;

  for (const entry of items) {
    const qty = entry.quantity || 1;
    if (entry.item.service === 'BUY') {
      buySubtotal += entry.item.price * qty;
    } else if (entry.item.service === 'RENT') {
      const weeks = entry.rentalWeeks || 1;
      rentSubtotal += entry.item.rentPerWeek * weeks * qty;
    } else if (entry.item.service === 'EXCHANGE') {
      exchangeCount += qty;
    } else if (entry.item.service === 'DONATE') {
      donateCount += qty;
    }
  }

  const transactionCommission = Math.round(buySubtotal * TRANSACTION_COMMISSION_RATE);
  const rentalCommission = Math.round(rentSubtotal * RENTAL_COMMISSION_RATE);
  const total = buySubtotal + rentSubtotal + transactionCommission + rentalCommission;

  return {
    buySubtotal,
    rentSubtotal,
    transactionCommission,
    rentalCommission,
    exchangeCount,
    donateCount,
    total,
  };
}
