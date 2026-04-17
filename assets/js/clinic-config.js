/**
 * clinic-config.js
 * Single source of truth for all clinic data.
 * Load via <script src="assets/js/clinic-config.js"></script>
 * No ES modules — sets window.CLINIC_CONFIG directly.
 */
window.CLINIC_CONFIG = {
  name:        "Evergreen Medical Centre",
  shortName:   "Evergreen",
  tagline:     "Compassionate Care, Exceptional Medicine",
  taglineL1:   "Compassionate Care,",
  taglineL2:   "Exceptional Medicine",
  subtitle:    "A patient-first practice dedicated to your long-term health. Expert physicians, modern diagnostics, and a warm environment — all under one roof.",
  phone:       "+1 (555) 234-7890",
  emergencyLine: "Call 911",
  email:       "hello@evergreenmedical.com",
  address:     "123 Wellness Boulevard, Suite 400",
  city:        "San Francisco, CA 94102",
  established: "2009",

  brand: {
    primary:     "#1B4332",
    accent:      "#C9A96E",
    bg:          "#FAF7F2",
    text:        "#1C1C1C",
    fontDisplay: "'Cormorant Garamond', Georgia, serif",
    fontBody:    "'DM Sans', system-ui, sans-serif",
    radius:      "rounded"
  },

  terms: {
    patients:     "Patients",
    doctors:      "Doctors",
    appointments: "Appointments"
  },

  hours: [
    { day: "Monday \u2013 Friday", time: "8:00 AM \u2013 6:00 PM", open: true  },
    { day: "Saturday",             time: "9:00 AM \u2013 2:00 PM", open: true  },
    { day: "Sunday",               time: "Closed",                 open: false }
  ],

  stats: [
    { num: "12K+", label: "Patients Served",    raw: 12000 },
    { num: "98%",  label: "Satisfaction Rate",  raw: 98    },
    { num: "24",   label: "Physicians On Staff", raw: 24   },
    { num: "15+",  label: "Years of Excellence", raw: 15   }
  ],

  // ── Services ──────────────────────────────────────────────────────────────
  services: [
    {
      id:          "svc-general",
      name:        "General Practice",
      category:    "Primary Care",
      duration:    30,
      priceRange:  "$120 – $200",
      description: "Comprehensive primary care for adults and children, including routine checkups, chronic disease management, preventive screenings, and same-day sick visits.",
      shortDesc:   "Your first point of contact for all health concerns.",
      icon:        "heart"
    },
    {
      id:          "svc-cardiology",
      name:        "Cardiology",
      category:    "Specialist",
      duration:    45,
      priceRange:  "$250 – $450",
      description: "Full cardiac diagnostics and long-term heart health management. Services include ECGs, echocardiograms, Holter monitoring, stress testing, and lifestyle counseling.",
      shortDesc:   "Advanced heart care from diagnosis to long-term management.",
      icon:        "activity"
    },
    {
      id:          "svc-pediatrics",
      name:        "Pediatrics",
      category:    "Primary Care",
      duration:    30,
      priceRange:  "$110 – $180",
      description: "Dedicated care for infants, children, and adolescents. Growth monitoring, immunization schedules, developmental assessments, and family health guidance.",
      shortDesc:   "Expert care for your child from newborn through teen years.",
      icon:        "star"
    },
    {
      id:          "svc-womens-health",
      name:        "Women's Health",
      category:    "Specialist",
      duration:    40,
      priceRange:  "$150 – $300",
      description: "Gynecological care, prenatal support, contraceptive counseling, menopause management, and reproductive health services delivered with sensitivity and expertise.",
      shortDesc:   "Holistic care for every stage of a woman's life.",
      icon:        "droplet"
    },
    {
      id:          "svc-orthopedics",
      name:        "Orthopedics",
      category:    "Specialist",
      duration:    45,
      priceRange:  "$200 – $400",
      description: "Musculoskeletal care for joints, bones, and sports injuries. Non-surgical and surgical pathways including physiotherapy referrals, cortisone injections, and joint assessments.",
      shortDesc:   "Relief for joint, bone, and sports-related conditions.",
      icon:        "zap"
    },
    {
      id:          "svc-mental-health",
      name:        "Mental Health",
      category:    "Specialist",
      duration:    60,
      priceRange:  "$180 – $320",
      description: "Compassionate support for anxiety, depression, burnout, and stress. Individual therapy sessions, psychiatric consultation, and referral coordination under one roof.",
      shortDesc:   "Professional support for mind and emotional wellbeing.",
      icon:        "cloud"
    },
    {
      id:          "svc-dermatology",
      name:        "Dermatology",
      category:    "Specialist",
      duration:    30,
      priceRange:  "$160 – $280",
      description: "Medical and cosmetic dermatology including acne treatment, eczema management, skin cancer screening, mole mapping, and minor surgical excisions.",
      shortDesc:   "Expert skin care from routine checks to complex conditions.",
      icon:        "eye"
    },
    {
      id:          "svc-neurology",
      name:        "Neurology",
      category:    "Specialist",
      duration:    60,
      priceRange:  "$280 – $500",
      description: "Diagnosis and management of neurological conditions including migraines, epilepsy, neuropathy, multiple sclerosis, and cognitive disorders. EEG and nerve conduction studies available.",
      shortDesc:   "Specialist care for the brain, spine, and nervous system.",
      icon:        "brain"
    }
  ],

  // ── Doctors ───────────────────────────────────────────────────────────────
  doctors: [
    {
      id:           "dr-mitchell",
      name:         "Dr. Sarah Mitchell",
      specialty:    "General Practice",
      qualifications: ["MD, Johns Hopkins University", "ABFM Board Certified", "Fellow, American Academy of Family Physicians"],
      bio:          "With 15 years of primary care experience, Dr. Mitchell is passionate about preventive medicine and building long-term relationships with her patients. Trained at Johns Hopkins, she combines evidence-based practice with a genuinely patient-centered approach.",
      photo:        null,
      initials:     "SM",
      languages:    ["English", "Spanish"],
      workingDays:  ["Mon", "Tue", "Wed", "Thu", "Fri"],
      services:     ["svc-general"]
    },
    {
      id:           "dr-okafor",
      name:         "Dr. James Okafor",
      specialty:    "Cardiology",
      qualifications: ["MD, University of Michigan", "PhD (Cardiovascular Physiology)", "ABIM Board Certified – Cardiology"],
      bio:          "An interventional cardiologist with a focus on non-invasive diagnostics and lifestyle-based cardiac care, Dr. Okafor has published extensively on heart disease prevention. He believes the most powerful cardiac medicine starts with patient education.",
      photo:        null,
      initials:     "JO",
      languages:    ["English", "Yoruba"],
      workingDays:  ["Mon", "Wed", "Thu", "Fri"],
      services:     ["svc-cardiology"]
    },
    {
      id:           "dr-anand",
      name:         "Dr. Priya Anand",
      specialty:    "Pediatrics",
      qualifications: ["MD, Stanford University School of Medicine", "ABP Board Certified – Pediatrics", "Certificate in Adolescent Medicine"],
      bio:          "Board-certified pediatrician dedicated to healthy development from newborn through adolescence. Dr. Anand is known for her calm, reassuring approach with anxious children and for the clear guidance she provides to parents at every stage.",
      photo:        null,
      initials:     "PA",
      languages:    ["English", "Hindi", "Tamil"],
      workingDays:  ["Mon", "Tue", "Thu", "Fri"],
      services:     ["svc-pediatrics"]
    },
    {
      id:           "dr-chen",
      name:         "Dr. Marcus Chen",
      specialty:    "Orthopedics",
      qualifications: ["MD, University of California, San Francisco", "ABOS Board Certified – Orthopaedic Surgery", "Fellowship in Sports Medicine, Hospital for Special Surgery"],
      bio:          "A sports medicine specialist with expertise in minimally invasive joint procedures, Dr. Chen has treated athletes at collegiate and professional levels. He prioritizes conservative, non-surgical management whenever clinically appropriate.",
      photo:        null,
      initials:     "MC",
      languages:    ["English", "Mandarin"],
      workingDays:  ["Tue", "Wed", "Thu", "Fri"],
      services:     ["svc-orthopedics"]
    },
    {
      id:           "dr-hayes",
      name:         "Dr. Olivia Hayes",
      specialty:    "Women's Health",
      qualifications: ["MD, Harvard Medical School", "ABOG Board Certified – Obstetrics & Gynecology", "Diploma in Reproductive Endocrinology"],
      bio:          "Dr. Hayes brings warmth and deep expertise to all aspects of women's health, from adolescent gynecology through menopause. She is a strong advocate for shared decision-making and ensures every patient feels heard and respected.",
      photo:        null,
      initials:     "OH",
      languages:    ["English", "French"],
      workingDays:  ["Mon", "Tue", "Wed", "Fri"],
      services:     ["svc-womens-health"]
    },
    {
      id:           "dr-patel",
      name:         "Dr. Rohan Patel",
      specialty:    "Mental Health",
      qualifications: ["MD, Columbia University College of Physicians & Surgeons", "ABPN Board Certified – Psychiatry", "Certificate in Cognitive Behavioural Therapy"],
      bio:          "Dr. Patel specializes in adult psychiatry and integrative mental health. He combines pharmacological expertise with evidence-based talk therapy techniques, and is committed to reducing the stigma around mental health care.",
      photo:        null,
      initials:     "RP",
      languages:    ["English", "Gujarati"],
      workingDays:  ["Mon", "Wed", "Thu"],
      services:     ["svc-mental-health"]
    }
  ],

  // ── Testimonials ──────────────────────────────────────────────────────────
  testimonials: [
    {
      quote:  "The staff made me feel genuinely cared for from the moment I walked in. My doctor took time to explain everything clearly. I finally feel confident in my health plan.",
      author: "Rebecca T.",
      role:   "Patient since 2021",
      stars:  5
    },
    {
      quote:  "I've been bringing my kids here for three years. Dr. Anand is exceptional — patient, thorough, and wonderful with anxious little ones. Wouldn't trust anyone else.",
      author: "Michael D.",
      role:   "Parent of two",
      stars:  5
    },
    {
      quote:  "After years of dismissive experiences elsewhere, finding this clinic was a revelation. They treat you like a whole person, not just a file. My cardiac health has improved dramatically.",
      author: "Sandra L.",
      role:   "Patient since 2019",
      stars:  5
    }
  ],

  // ── FAQs ──────────────────────────────────────────────────────────────────
  faqs: [
    {
      id:       "faq-booking",
      question: "How do I book an appointment?",
      answer:   "You can book online through our website, call our reception desk directly, or visit us in person. We offer same-day appointments for urgent concerns."
    },
    {
      id:       "faq-walkins",
      question: "Do you accept walk-in patients?",
      answer:   "Yes, we welcome walk-in patients during regular hours on a first-come, first-served basis. Booked appointments are prioritized to minimize wait times."
    },
    {
      id:       "faq-insurance",
      question: "Which insurance plans do you accept?",
      answer:   "We accept most major insurance plans including BlueCross, Aetna, Cigna, UnitedHealth, and Medicare/Medicaid. Contact us to confirm your specific plan."
    },
    {
      id:       "faq-records",
      question: "How do I access my medical records?",
      answer:   "Patients can access records through our secure patient portal, or by submitting a written request to our records office. Turnaround is typically 3–5 business days."
    },
    {
      id:       "faq-first-visit",
      question: "What should I bring to my first visit?",
      answer:   "Please bring a valid photo ID, your insurance card, a list of current medications, and any relevant prior medical records or referral letters."
    },
    {
      id:       "faq-telehealth",
      question: "Do you offer telehealth consultations?",
      answer:   "Yes, we offer video consultations for follow-up appointments, non-urgent concerns, and prescription renewals. Book a telehealth slot through our portal."
    }
  ],

  insurance: ["BlueCross", "Aetna", "Cigna", "UnitedHealth", "Medicare", "Humana"],

  about: [
    "Founded with the conviction that exceptional healthcare should be accessible, Evergreen Medical Centre has grown from a single-practice clinic into a multi-specialty centre trusted by thousands of families across San Francisco.",
    "Our physicians blend clinical rigor with genuine human connection — because we believe the doctor-patient relationship is the foundation of everything we do. From your first visit to ongoing care, every interaction is designed around you."
  ],

  values: [
    { icon: "handshake", title: "Patient-First",       desc: "Every decision centers on your wellbeing, dignity, and comfort." },
    { icon: "microscope", title: "Clinical Excellence", desc: "Rigorous standards and continuous education guide our practice." },
    { icon: "leaf",       title: "Whole-Person Care",   desc: "We address mind, body, and lifestyle — not just symptoms." },
    { icon: "message",    title: "Open Communication",  desc: "We explain clearly, listen deeply, and partner with you." }
  ],

  navLinks: [
    { label: "Services",  href: "index.html#services" },
    { label: "About",     href: "index.html#about"    },
    { label: "Doctors",   href: "doctors.html"        },
    { label: "Book",      href: "booking.html"        },
    { label: "Contact",   href: "index.html#contact"  }
  ],

  footer: {
    company:  ["About Us", "Our Team", "Careers", "News & Blog", "Accreditations"],
    services: ["General Practice", "Cardiology", "Pediatrics", "Women's Health", "Mental Health"],
    patient:  ["Book Appointment", "Patient Portal", "Medical Records", "Insurance Info", "FAQs"]
  },

  // ── Demo / POC data ───────────────────────────────────────────────────────
  // All data below is fictional and intended for demonstration purposes only.
  _demo: {

    // 8 upcoming appointments for the patient portal
    upcomingAppointments: [
      { id: "APT-001", date: "2026-04-22", time: "10:00 AM", doctor: "Dr. Sarah Mitchell", service: "General Practice",  status: "confirmed"  },
      { id: "APT-002", date: "2026-04-24", time: "2:30 PM",  doctor: "Dr. James Okafor",  service: "Cardiology",        status: "confirmed"  },
      { id: "APT-003", date: "2026-04-28", time: "9:00 AM",  doctor: "Dr. Priya Anand",   service: "Pediatrics",        status: "pending"    },
      { id: "APT-004", date: "2026-05-02", time: "11:00 AM", doctor: "Dr. Olivia Hayes",  service: "Women's Health",    status: "confirmed"  },
      { id: "APT-005", date: "2026-05-05", time: "3:00 PM",  doctor: "Dr. Marcus Chen",   service: "Orthopedics",       status: "confirmed"  },
      { id: "APT-006", date: "2026-05-08", time: "10:30 AM", doctor: "Dr. Rohan Patel",   service: "Mental Health",     status: "pending"    },
      { id: "APT-007", date: "2026-05-12", time: "9:30 AM",  doctor: "Dr. Sarah Mitchell", service: "General Practice", status: "confirmed"  },
      { id: "APT-008", date: "2026-05-19", time: "1:00 PM",  doctor: "Dr. James Okafor",  service: "Cardiology",        status: "pending"    }
    ],

    // 6 past visits
    visitHistory: [
      { date: "2026-03-10", doctor: "Dr. Sarah Mitchell", service: "General Practice",  notes: "Annual checkup. Blood pressure slightly elevated; lifestyle modifications recommended." },
      { date: "2026-02-14", doctor: "Dr. James Okafor",  service: "Cardiology",         notes: "Follow-up ECG. Results normal. Continue current medication, next review in 3 months." },
      { date: "2026-01-20", doctor: "Dr. Priya Anand",   service: "Pediatrics",         notes: "Routine 18-month developmental check. All milestones met. MMR booster administered." },
      { date: "2026-01-08", doctor: "Dr. Marcus Chen",   service: "Orthopedics",        notes: "Right knee assessment. MRI ordered. Physiotherapy referral issued." },
      { date: "2026-02-20", doctor: "Dr. Olivia Hayes",  service: "Women's Health",     notes: "Annual gynecological exam. Pap smear collected. Results pending — normal expected." },
      { date: "2026-03-05", doctor: "Dr. Rohan Patel",   service: "Mental Health",      notes: "Initial psychiatric assessment. CBT course commenced. Review in 6 weeks." }
    ],

    // 5 patient documents
    documents: [
      { name: "Blood Panel Results",        date: "2026-03-11", type: "Lab Report"     },
      { name: "ECG Report – Feb 2026",       date: "2026-02-14", type: "Diagnostic"     },
      { name: "MRI Right Knee",             date: "2026-01-10", type: "Imaging"        },
      { name: "Referral Letter – Physio",   date: "2026-01-08", type: "Referral"       },
      { name: "Vaccination Record",         date: "2026-03-05", type: "Immunisation"   }
    ],

    // 12 patients for admin panel
    patients: [
      { id: "PAT-001", name: "Rebecca Torres",    dob: "1985-06-12", lastVisit: "2026-03-10", doctor: "Dr. Sarah Mitchell", status: "active"   },
      { id: "PAT-002", name: "Michael Davidson",  dob: "1978-11-03", lastVisit: "2026-02-14", doctor: "Dr. James Okafor",  status: "active"   },
      { id: "PAT-003", name: "Sandra Liu",        dob: "1963-04-27", lastVisit: "2026-01-20", doctor: "Dr. James Okafor",  status: "active"   },
      { id: "PAT-004", name: "Emily Carter",      dob: "1995-08-19", lastVisit: "2026-03-22", doctor: "Dr. Olivia Hayes",  status: "active"   },
      { id: "PAT-005", name: "Jason Kim",         dob: "1990-02-14", lastVisit: "2026-01-08", doctor: "Dr. Marcus Chen",   status: "inactive" },
      { id: "PAT-006", name: "Aisha Nwosu",       dob: "1988-09-30", lastVisit: "2026-04-01", doctor: "Dr. Rohan Patel",   status: "active"   },
      { id: "PAT-007", name: "Thomas Brennan",    dob: "1972-07-08", lastVisit: "2026-02-28", doctor: "Dr. Sarah Mitchell", status: "active"  },
      { id: "PAT-008", name: "Mei-Ling Zhang",    dob: "2018-03-15", lastVisit: "2026-01-20", doctor: "Dr. Priya Anand",   status: "active"   },
      { id: "PAT-009", name: "Carlos Vega",       dob: "1960-12-01", lastVisit: "2026-02-20", doctor: "Dr. James Okafor",  status: "inactive" },
      { id: "PAT-010", name: "Hannah Müller",     dob: "2000-05-22", lastVisit: "2026-03-15", doctor: "Dr. Olivia Hayes",  status: "active"   },
      { id: "PAT-011", name: "David Osei",        dob: "1982-10-09", lastVisit: "2026-04-05", doctor: "Dr. Sarah Mitchell", status: "active"  },
      { id: "PAT-012", name: "Fatima Al-Rashid",  dob: "1975-01-17", lastVisit: "2026-03-28", doctor: "Dr. Rohan Patel",   status: "active"   }
    ],

    // 10 admin appointments spread Mon–Fri (2026-04-21 to 2026-04-25) for calendar view
    adminAppointments: [
      { id: "AADM-001", patient: "Rebecca Torres",   doctor: "Dr. Sarah Mitchell", service: "General Practice",  date: "2026-04-21", time: "09:00", duration: 30, status: "confirmed" },
      { id: "AADM-002", patient: "Michael Davidson", doctor: "Dr. James Okafor",  service: "Cardiology",         date: "2026-04-21", time: "10:30", duration: 45, status: "confirmed" },
      { id: "AADM-003", patient: "Emily Carter",     doctor: "Dr. Olivia Hayes",  service: "Women's Health",     date: "2026-04-22", time: "09:00", duration: 40, status: "confirmed" },
      { id: "AADM-004", patient: "Thomas Brennan",   doctor: "Dr. Sarah Mitchell", service: "General Practice",  date: "2026-04-22", time: "11:00", duration: 30, status: "pending"   },
      { id: "AADM-005", patient: "Mei-Ling Zhang",   doctor: "Dr. Priya Anand",   service: "Pediatrics",         date: "2026-04-23", time: "10:00", duration: 30, status: "confirmed" },
      { id: "AADM-006", patient: "Aisha Nwosu",      doctor: "Dr. Rohan Patel",   service: "Mental Health",      date: "2026-04-23", time: "14:00", duration: 60, status: "confirmed" },
      { id: "AADM-007", patient: "Jason Kim",        doctor: "Dr. Marcus Chen",   service: "Orthopedics",        date: "2026-04-24", time: "09:30", duration: 45, status: "confirmed" },
      { id: "AADM-008", patient: "Hannah Müller",    doctor: "Dr. Olivia Hayes",  service: "Women's Health",     date: "2026-04-24", time: "11:30", duration: 40, status: "pending"   },
      { id: "AADM-009", patient: "David Osei",       doctor: "Dr. Sarah Mitchell", service: "General Practice",  date: "2026-04-25", time: "10:00", duration: 30, status: "confirmed" },
      { id: "AADM-010", patient: "Fatima Al-Rashid", doctor: "Dr. Rohan Patel",   service: "Mental Health",      date: "2026-04-25", time: "15:00", duration: 60, status: "confirmed" }
    ],

    // 12 months of appointment counts (Jan–Dec)
    monthlyAppointments: [45, 52, 61, 48, 70, 83, 91, 78, 65, 72, 88, 95],

    // Services breakdown for doughnut chart (%)
    servicesBreakdown: [
      { label: "General Practice", value: 38 },
      { label: "Cardiology",       value: 18 },
      { label: "Pediatrics",       value: 15 },
      { label: "Women's Health",   value: 12 },
      { label: "Orthopedics",      value: 10 },
      { label: "Other",            value:  7 }
    ],

    // New vs returning patients for line chart (6 months)
    newVsReturning: [
      { month: "Nov", new: 28, returning: 45 },
      { month: "Dec", new: 22, returning: 48 },
      { month: "Jan", new: 35, returning: 52 },
      { month: "Feb", new: 41, returning: 58 },
      { month: "Mar", new: 38, returning: 61 },
      { month: "Apr", new: 44, returning: 65 }
    ],

    // Peak booking hours for horizontal bar chart
    peakHours: [
      { hour: "8\u20139 AM",    count: 12 },
      { hour: "9\u201310 AM",   count: 28 },
      { hour: "10\u201311 AM",  count: 35 },
      { hour: "11\u201312 PM",  count: 31 },
      { hour: "2\u20133 PM",    count: 26 },
      { hour: "3\u20134 PM",    count: 22 },
      { hour: "4\u20135 PM",    count: 18 }
    ]
  }
};
