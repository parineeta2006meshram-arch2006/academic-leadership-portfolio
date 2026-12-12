export const IMAGE_ASSETS = {
  heroLeader: '/src/assets/images/hero_academic_leader_1797106738481.webp',
  campusArchitecture: '/src/assets/images/about_campus_architecture_1797106739444.webp',
  researchLab: '/src/assets/images/initiative_research_lab_1797106739297.webp',
  mentorshipSeminar: '/src/assets/images/initiative_mentorship_seminar_1797106739251.webp',
  incubationHub: '/src/assets/images/initiative_incubation_hub_1797106739101.webp',
} as const;

export interface MetricItem {
  id: string;
  label: string;
  value: number | null;
  suffix: string;
  placeholderHint: string;
  contextNote: string;
}

export interface AnnualDataPoint {
  year: string;
  publications: number | null;
  initiatives: number | null;
}

export interface FocusAllocationItem {
  id: string;
  label: string;
  weight: number | null;
  description: string;
}

export interface QualificationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface LeadershipPillar {
  id: string;
  index: string;
  title: string;
  headline: string;
  summary: string;
  principles: string[];
  outcomeFocus: string;
}

export interface ExpertiseNode {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  description: string;
  subDisciplines: string[];
  angle: number;
}

export interface InitiativeItem {
  id: string;
  title: string;
  category: 'Research' | 'Academic' | 'Incubation';
  period: string;
  summary: string;
  image?: string;
  imageAlt?: string;
}

export interface ProfileData {
  fullName: string;
  initials: string;
  designation: string;
  institution: string;
  heroHeadline: string;
  heroSummary: string;
  aboutStatement: string;
  aboutBiographyLeft: string;
  aboutBiographyRight: string;
  visionStatement: string;
  missionStatement: string;
  closingStatement: string;
  contactEmail: string;
  contactOffice: string;
  contactPhone: string;
  scholarUrl: string;
  linkedinUrl: string;
  orcidUrl: string;
  qualifications: QualificationItem[];
  experienceItems: QualificationItem[];
  responsibilities: string[];
  metrics: MetricItem[];
  annualRecords: AnnualDataPoint[];
  focusAllocations: FocusAllocationItem[];
  initiatives: InitiativeItem[];
}

export const DEFAULT_PROFILE_DATA: ProfileData = {
  fullName: '[Academic Leader Full Name]',
  initials: 'AL',
  designation: '[Academic Designation / Dean / Chair Title]',
  institution: '[Institution & Department Name — Editable Placeholder]',
  heroHeadline: 'Advancing Scholarly Rigor & Academic Leadership',
  heroSummary:
    'Institutional stewardship, interdisciplinary research, and student mentorship presented in an editable academic profile.',
  aboutStatement:
    'Rooted in rigorous inquiry, collaborative governance, and a commitment to preparing students for complex engineering and societal challenges.',
  aboutBiographyLeft:
    'This biography section is structured as an editable institutional monograph. Replace this placeholder narrative with the academic leader’s verified educational journey, foundational teaching philosophy, and formative research milestones across higher education institutions.',
  aboutBiographyRight:
    'Through deliberate curriculum modernization, faculty development, and industry-academia alignment, academic leadership transforms classrooms into active centers of discovery. Update this column with verified administrative tenures, accreditation leadership, and institutional stewardship.',
  visionStatement:
    '[Editable Vision Placeholder] To cultivate an inclusive, research-driven academic ecosystem where foundational engineering principles intersect with ethical innovation and lifelong inquiry.',
  missionStatement:
    '[Editable Mission Placeholder] To empower faculty and students through structured mentorship, transparent academic governance, interdisciplinary laboratories, and real-world problem solving.',
  closingStatement:
    'Open to scholarly dialogue, institutional collaboration, research advisory, and academic mentorship inquiries.',
  contactEmail: '',
  contactOffice: '[Office / Cabin Location — Editable Placeholder]',
  contactPhone: '',
  scholarUrl: '',
  linkedinUrl: '',
  orcidUrl: '',
  qualifications: [
    {
      id: 'q1',
      degree: '[Doctoral Degree — e.g., Ph.D. in Discipline]',
      institution: '[Awarding University — Editable Placeholder]',
      period: '[Year]',
    },
    {
      id: 'q2',
      degree: '[Postgraduate Degree — e.g., M.Tech / M.E. / M.Sc.]',
      institution: '[Awarding University — Editable Placeholder]',
      period: '[Year]',
    },
    {
      id: 'q3',
      degree: '[Undergraduate Degree — e.g., B.E. / B.Tech]',
      institution: '[Awarding University — Editable Placeholder]',
      period: '[Year]',
    },
  ],
  experienceItems: [
    {
      id: 'e1',
      degree: '[Current Leadership Role — Editable Placeholder]',
      institution: '[Department / Institution Name]',
      period: '[Start Year – Present]',
    },
    {
      id: 'e2',
      degree: '[Prior Academic Appointment — Editable Placeholder]',
      institution: '[Institution / Faculty Board]',
      period: '[Period]',
    },
    {
      id: 'e3',
      degree: '[Research / Advisory Tenure — Editable Placeholder]',
      institution: '[Research Center / Council]',
      period: '[Period]',
    },
  ],
  responsibilities: [
    '[Editable Responsibility] Academic curriculum design, outcome-based education alignment, and quality assurance',
    '[Editable Responsibility] Faculty mentorship, research grant review, and departmental governance',
    '[Editable Responsibility] Student incubation guidance, capstone evaluation, and industry MoU oversight',
  ],
  metrics: [
    {
      id: 'experience',
      label: 'Years of Academic Experience',
      value: null,
      suffix: '+',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified teaching & leadership tenure',
    },
    {
      id: 'publications',
      label: 'Research Publications',
      value: null,
      suffix: '',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified peer-reviewed papers & books',
    },
    {
      id: 'projects',
      label: 'Projects & Initiatives',
      value: null,
      suffix: '',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified funded & institutional projects',
    },
    {
      id: 'students',
      label: 'Students Mentored',
      value: null,
      suffix: '+',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified doctoral, PG & UG mentees',
    },
    {
      id: 'awards',
      label: 'Awards & Recognitions',
      value: null,
      suffix: '',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified academic honors & fellowships',
    },
    {
      id: 'contributions',
      label: 'Institutional Contributions',
      value: null,
      suffix: '',
      placeholderHint: 'Editable Placeholder',
      contextNote: 'Enter verified boards, labs & centers established',
    },
  ],
  annualRecords: [
    { year: '2021', publications: null, initiatives: null },
    { year: '2022', publications: null, initiatives: null },
    { year: '2023', publications: null, initiatives: null },
    { year: '2024', publications: null, initiatives: null },
    { year: '2025', publications: null, initiatives: null },
    { year: '2026', publications: null, initiatives: null },
  ],
  focusAllocations: [
    {
      id: 'teaching',
      label: 'Teaching & Pedagogy',
      weight: null,
      description: 'Curriculum architecture, active classroom instruction, and outcome-based learning.',
    },
    {
      id: 'research',
      label: 'Research & Development',
      weight: null,
      description: 'Peer-reviewed scholarship, laboratory direction, and grant-backed inquiry.',
    },
    {
      id: 'governance',
      label: 'Institutional Governance',
      weight: null,
      description: 'Accreditation readiness, academic councils, and departmental strategy.',
    },
    {
      id: 'mentorship',
      label: 'Student Development',
      weight: null,
      description: 'Thesis supervision, career advisory, and interdisciplinary project coaching.',
    },
    {
      id: 'incubation',
      label: 'Innovation & Collaboration',
      weight: null,
      description: 'Incubation ecosystems, industry partnerships, and translational prototypes.',
    },
  ],
  initiatives: [
    {
      id: 'init-1',
      title: 'Applied Research & Systems Laboratory Framework',
      category: 'Research',
      period: '[Year Placeholder]',
      summary:
        'Editable initiative summary highlighting structured laboratory inquiry, collaborative faculty schematics, and peer-reviewed knowledge transfer.',
      image: IMAGE_ASSETS.researchLab,
      imageAlt: 'University researchers collaborating over engineering schematics in a sunlit laboratory',
    },
    {
      id: 'init-2',
      title: 'Structured Student Mentorship & Seminar Colloquium',
      category: 'Academic',
      period: '[Year Placeholder]',
      summary:
        'Editable initiative summary detailing small-group seminar mentorship, analytical problem solving, and undergraduate-to-research pathways.',
      image: IMAGE_ASSETS.mentorshipSeminar,
      imageAlt: 'Academic leader engaging university students in a sunlit seminar classroom',
    },
    {
      id: 'init-3',
      title: 'Campus Innovation & Incubation Ecosystem',
      category: 'Incubation',
      period: '[Year Placeholder]',
      summary:
        'Editable initiative summary documenting student startup mentorship, prototype validation, and institutional incubation support.',
      image: IMAGE_ASSETS.incubationHub,
      imageAlt: 'Modern university incubation hub workspace with collaborative student desks',
    },
    {
      id: 'init-4',
      title: 'Curriculum Modernization & Outcome-Based Assessment',
      category: 'Academic',
      period: '[Year Placeholder]',
      summary:
        'Editable milestone capturing syllabus alignment with emerging engineering standards, interdisciplinary electives, and laboratory rubrics.',
    },
    {
      id: 'init-5',
      title: 'Industry–Academia Collaborative Advisory Council',
      category: 'Incubation',
      period: '[Year Placeholder]',
      summary:
        'Editable milestone detailing structured industry dialogues, sponsored problem statements, and student internship pipelines.',
    },
  ],
};

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    id: 'excellence',
    index: '01',
    title: 'Academic Excellence',
    headline: 'Rigorous Standards & Pedagogical Clarity',
    summary:
      'Sustaining high scholarly expectations through transparent assessment rubrics, outcome-based curriculum design, and continuous faculty development.',
    principles: [
      'Outcome-based syllabus alignment with contemporary analytical frameworks',
      'Peer-reviewed academic auditing and continuous quality enhancement',
      'Balanced integration of foundational theory and studio experimentation',
    ],
    outcomeFocus: 'Accreditation readiness & enduring academic standards',
  },
  {
    id: 'innovation',
    index: '02',
    title: 'Innovation',
    headline: 'Translating Inquiry into Viable Prototypes',
    summary:
      'Cultivating an institutional environment where creative technical inquiry moves thoughtfully from conceptual sketches to validated, real-world solutions.',
    principles: [
      'Design-thinking workflows embedded across undergraduate project cycles',
      'Cross-departmental ideation workshops and patent literacy mentoring',
      'Close alignment with campus incubation centers and early prototype grants',
    ],
    outcomeFocus: 'Intellectual property awareness & translational design',
  },
  {
    id: 'research',
    index: '03',
    title: 'Research & Development',
    headline: 'Interdisciplinary Laboratories & Grant Culture',
    summary:
      'Advancing methodical investigation through shared laboratory infrastructure, structured literature synthesis, and ethical publication standards.',
    principles: [
      'Collaborative faculty-student research clusters across allied disciplines',
      'Methodical experimental documentation and reproducible benchmarking',
      'Strategic pursuit of sponsored research and institutional grant proposals',
    ],
    outcomeFocus: 'Peer-reviewed scholarship & applied laboratory capacity',
  },
  {
    id: 'student-dev',
    index: '04',
    title: 'Student Development',
    headline: 'Whole-Scholar Mentorship & Readiness',
    summary:
      'Supporting students beyond coursework—building analytical confidence, technical communication, ethical judgment, and leadership resilience.',
    principles: [
      'Structured one-on-one academic advising and thesis guidance',
      'Technical colloquia, peer review circles, and presentation coaching',
      'Equitable access to research fellowships and interdisciplinary competitions',
    ],
    outcomeFocus: 'Graduates equipped for scholarship, industry & civic leadership',
  },
  {
    id: 'institutional-growth',
    index: '05',
    title: 'Institutional Growth',
    headline: 'Long-Horizon Stewardship & Infrastructure',
    summary:
      'Strengthening institutional capacity through thoughtful resource planning, modern laboratory modernization, and resilient governance.',
    principles: [
      'Multi-year academic roadmap planning aligned with institutional charters',
      'Transparent committee workflows and measurable departmental milestones',
      'Sustainable laboratory expansion and digital scholarly archives',
    ],
    outcomeFocus: 'Durable institutional reputation & operational coherence',
  },
  {
    id: 'collaboration',
    index: '06',
    title: 'Collaboration & Mentorship',
    headline: 'Connected Ecosystems Across Academia & Industry',
    summary:
      'Building durable bridges among faculty peers, partner universities, incubation ecosystems, and industry practitioners for mutual knowledge exchange.',
    principles: [
      'Co-mentored capstone cohorts with practicing engineers and founders',
      'Inter-institutional symposia, visiting lectures, and joint working groups',
      'Early-career faculty onboarding and collegial teaching mentorship',
    ],
    outcomeFocus: 'Shared scholarly networks & vibrant campus partnerships',
  },
];

export const EXPERTISE_NODES: ExpertiseNode[] = [
  {
    id: 'pedagogy',
    label: 'Curriculum & Pedagogy',
    shortLabel: 'Pedagogy',
    category: 'Academic Architecture',
    description:
      'Designing cohesive degree pathways, outcome-based educational frameworks, and active studio-classroom methodologies.',
    subDisciplines: ['Outcome-Based Education', 'Laboratory Rubrics', 'Academic Assessment', 'Interdisciplinary Electives'],
    angle: -90,
  },
  {
    id: 'research',
    label: 'Applied Research',
    shortLabel: 'Research',
    category: 'Scholarly Inquiry',
    description:
      'Directing methodical investigation, experimental validation, and ethical peer-reviewed dissemination.',
    subDisciplines: ['Experimental Design', 'Technical Synthesis', 'Peer Review Standards', 'Sponsored Proposals'],
    angle: -30,
  },
  {
    id: 'incubation',
    label: 'Innovation & Incubation',
    shortLabel: 'Incubation',
    category: 'Translational Ecosystem',
    description:
      'Guiding student founders and research teams from early conceptual validation toward functional prototypes and ventures.',
    subDisciplines: ['Prototype Validation', 'Startup Mentorship', 'IP & Patent Literacy', 'Incubation Governance'],
    angle: 30,
  },
  {
    id: 'governance',
    label: 'Accreditation & Governance',
    shortLabel: 'Governance',
    category: 'Institutional Leadership',
    description:
      'Stewarding departmental quality assurance, academic boards, institutional compliance, and long-term planning.',
    subDisciplines: ['Quality Assurance', 'Academic Councils', 'Strategic Roadmaps', 'Resource Stewardship'],
    angle: 90,
  },
  {
    id: 'mentorship',
    label: 'Student & Faculty Mentorship',
    shortLabel: 'Mentorship',
    category: 'Human Capital',
    description:
      'Cultivating scholarly confidence, thesis rigor, and early-career teaching excellence through sustained advising.',
    subDisciplines: ['Thesis Supervision', 'Faculty Onboarding', 'Colloquium Coaching', 'Career Pathways'],
    angle: 150,
  },
  {
    id: 'industry',
    label: 'Industry Collaboration',
    shortLabel: 'Partnerships',
    category: 'External Alignment',
    description:
      'Forging structured technical partnerships, advisory councils, and real-world engineering problem pipelines.',
    subDisciplines: ['Technical MoUs', 'Advisory Boards', 'Capstone Sponsorship', 'Workforce Readiness'],
    angle: 210,
  },
];

const STORAGE_KEY = 'academic_profile_data_v1';

export function loadProfileData(): ProfileData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE_DATA;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE_DATA,
      ...parsed,
      metrics: parsed.metrics?.length ? parsed.metrics : DEFAULT_PROFILE_DATA.metrics,
      annualRecords: parsed.annualRecords?.length ? parsed.annualRecords : DEFAULT_PROFILE_DATA.annualRecords,
      focusAllocations: parsed.focusAllocations?.length
        ? parsed.focusAllocations
        : DEFAULT_PROFILE_DATA.focusAllocations,
      qualifications: parsed.qualifications?.length ? parsed.qualifications : DEFAULT_PROFILE_DATA.qualifications,
      experienceItems: parsed.experienceItems?.length ? parsed.experienceItems : DEFAULT_PROFILE_DATA.experienceItems,
      responsibilities: parsed.responsibilities?.length
        ? parsed.responsibilities
        : DEFAULT_PROFILE_DATA.responsibilities,
      initiatives: parsed.initiatives?.length ? parsed.initiatives : DEFAULT_PROFILE_DATA.initiatives,
    };
  } catch {
    return DEFAULT_PROFILE_DATA;
  }
}

export function saveProfileData(data: ProfileData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function resetProfileData(): ProfileData {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_PROFILE_DATA;
}
