export const SERVICES_META = [
  {
    id: 'BUY',
    label: 'Buy & Sell',
    shortLabel: 'BUY',
    commission: '2% sale fee',
    tagline: 'Direct student-to-student resale',
    description:
      'Final-year students list items they no longer need and sell them directly to incoming students at 40-70% off retail.',
    examples: ['Second-hand textbooks', 'Mini-fridges', 'Bicycles', 'Hostel lamps'],
    accent: '#ffffff',
  },
  {
    id: 'RENT',
    label: 'Rent',
    shortLabel: 'RENT',
    commission: '5% rental fee',
    tagline: 'Temporary gear on demand',
    description:
      'Rent equipment you only need for a lab exam, cultural fest, or single semester without paying full ownership price.',
    examples: ['Mirrorless cameras', 'Scientific calculators', 'Sports rackets', 'Drafting kits'],
    accent: '#a3b18a',
  },
  {
    id: 'EXCHANGE',
    label: 'Exchange',
    shortLabel: 'EXCHANGE',
    commission: '₹0 platform fee',
    tagline: 'Zero-cash semester swaps',
    description:
      'Trade completed first-year textbooks, lab gear, or electronics for next semester courses with verified peers.',
    examples: ['Course textbooks', 'Stationery sets', 'Arduino kits', 'Lab gear'],
    accent: '#8ecae6',
  },
  {
    id: 'DONATE',
    label: 'Donate',
    shortLabel: 'DONATE',
    commission: '₹0 · Free forever',
    tagline: 'Senior-to-fresher handover',
    description:
      'Graduating students pass on usable essentials to incoming first-year students instead of discarding them during move-out.',
    examples: ['Lab coats', 'PYQ binders', 'Study hangers', 'Room organizers'],
    accent: '#e9c46a',
  },
];

export const REVENUE_STREAMS = [
  {
    stream: 'Transaction Commission',
    rate: '2% per completed sale',
    howItWorks:
      'Small platform fee on successful Buy & Sell transactions, covering verified IITD escrow coordination and hostel meetup protection.',
    example: '₹4,800 bicycle sale → ₹96 fee',
  },
  {
    stream: 'Featured Listings',
    rate: '₹49 / 7-day boost',
    howItWorks:
      'Basic listings stay 100% free to maximize student adoption; sellers optionally pay to pin high-ticket items in the hero bento slot.',
    example: 'Mini-fridge / bicycle priority placement',
  },
  {
    stream: 'Rental Commission',
    rate: '5% per rental booking',
    howItWorks:
      'CampusCart earns a commission on short-term camera, calculator, and sports equipment rentals between verified hostels.',
    example: '₹1,800/wk camera rent → ₹90 fee',
  },
  {
    stream: 'College Partnerships',
    rate: 'Annual institutional licence',
    howItWorks:
      'Hostel boards and sustainability cells partner with CampusCart for organised end-of-semester move-out reuse drives.',
    example: 'IITD Board for Hostel Management drives',
  },
  {
    stream: 'Business Advertisements',
    rate: 'Sponsored campus slots',
    howItWorks:
      'Relevant student-focused local businesses (bookshops near SDA Market, cycle repair kiosks, printout hubs) run non-intrusive cards.',
    example: 'SDA Book Depot · 10% IITD fresher discount',
  },
];

export const PROBLEM_BRIDGE = {
  fresherNeeds: [
    'Second-hand textbooks',
    'A scientific calculator',
    'A lab coat',
    'A bicycle',
    'A hostel room lamp',
    'A mini-fridge',
  ],
  seniorReality:
    'Meanwhile, a final-year student in Nilgiri or Kumaon has all six sitting unused in their hostel room before convocation.',
  campusImpact: [
    { label: 'Avg. Fresher Savings', value: '₹14,200', note: 'First-semester setup cost saved' },
    { label: 'Verified IITD Hostels', value: '17', note: '13 UG + 4 PG/Ph.D. hostels' },
    { label: 'Basic Listing Fee', value: '₹0', note: 'Free to attract every student' },
    { label: 'Items Reused / Sem', value: '1,400+', note: 'Diverted from hostel waste' },
  ],
};

export const SPONSORED_PARTNERS = [
  {
    id: 'partner-sda',
    tag: 'SPONSORED · CAMPUS PARTNER',
    name: 'SDA Market Cycle & Gear Care',
    offer: 'Free brake tune-up + ₹150 safety lock discount for CampusCart buyers',
    location: 'Opposite IIT Delhi Main Gate · 4 min walk',
  },
  {
    id: 'partner-jia',
    tag: 'SPONSORED · STUDENT PRINT HUB',
    name: 'Jia Sarai Bind & Print Co.',
    offer: '15% off spiral-bound course packs on verified IITD Entry Number',
    location: 'Jia Sarai Lane 2 · Open till 11 PM',
  },
];
