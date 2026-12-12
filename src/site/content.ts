// Everything the portfolio says, in one place. Pages read from here; the layout never holds copy.

export const PERSON = {
  name: 'Vinay Sharma',
  role: 'Security Researcher',
  title: 'Web & API Security',
  email: 'vinayyssharma17@gmail.com',
  cv: '/assets/ressume/Vinay_Sharma_Resume.pdf',
  photo: '/personal-photo.jpg',
  linkedin: 'https://linkedin.com/in/vinay19d/',
  github: 'https://github.com/sharma19d',
  githubUser: 'sharma19d',
  x: 'https://x.com/vinaysharrna',
  xUser: 'vinaysharrna',
  medium: 'https://medium.com/@Charon19d',
  youtube: 'https://www.youtube.com/watch?v=BRxCueP1lj0',
}

export const HERO = {
  line: 'Vinay Sharma.',
  subtitle: 'Software engineer and security researcher. I build secure systems, and break insecure ones.',
  roles: ['Security Engineer', 'Penetration Tester', 'Bug Hunter', 'Builder'],
  slide: 'Slide to explore',
  opening: 'Opening',
}

export type GroupId = 'profile' | 'work' | 'more'
export const GROUPS: { id: GroupId; title: string }[] = [
  { id: 'profile', title: 'Profile' },
  { id: 'work', title: 'Work' },
  { id: 'more', title: 'More' },
]

export type Page = { slug: string; group: GroupId; title: string; description: string }

export const PAGES: Page[] = [
  { slug: 'about', group: 'profile', title: 'About', description: 'Application Security Engineer and Researcher. Final-year Computer Science student.' },
  { slug: 'research', group: 'work', title: 'Research', description: 'Publicly registered vulnerabilities, vendor credits and halls of fame from my research.' },
  { slug: 'projects', group: 'work', title: 'Projects', description: 'Featured work, from a local IoT security appliance to a 100kV Marx generator.' },
  { slug: 'experience', group: 'work', title: 'Experience', description: 'Where I have built and broken things for a living, and the credentials behind it.' },
  { slug: 'media', group: 'more', title: 'Media', description: 'Hackathons, team wins and prize distributions, and the videos and articles where I share my research.' },
]

/** Old addresses, kept working. */
export const REDIRECTS: Record<string, string> = {
  '/impact': '/about#in-numbers',
  '/advisories': '/research',
  '/recognition': '/research#halls-of-fame',
  '/certifications': '/experience#certifications',
  '/gallery': '/media',
  '/writing': '/media#articles',
  '/contact': '/#contact',
}

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug)
export const pathOf = (p: Page) => `/${p.slug}`

// ── About ──

export const ABOUT = [
  "I research web and API security, with a focus on authorization and business logic. I'm in my final year of Computer Science at Pimpri Chinchwad University (CGPA 9.0+).",
  'My disclosures include four CVEs: **CVE-2025-61148**, **CVE-2026-35678**, **CVE-2026-141297** and **CVE-2026-149994**. NASA, WHO, NFL, Mercedes-Benz, LG and Eduplus have acknowledged my research.',
  'At Fiinny I designed the architecture of a multi-seller marketplace and shipped backend-verified payments, order recovery and fulfillment workflows. Outside work I build security tools, from a local IoT security appliance to an auditable data-wiping tool.',
]

export const ARSENAL = [
  { title: 'Application security', items: ['OWASP Top 10', 'Secure code review', 'SAST / DAST', 'Threat modeling (STRIDE)', 'CVSS scoring', 'Responsible disclosure'] },
  { title: 'Security tools', items: ['Burp Suite', 'OWASP ZAP', 'Nmap', 'Metasploit', 'Wireshark', 'Nessus'] },
  { title: 'Engineering', items: ['Python', 'JavaScript', 'SQL', 'FastAPI', 'Next.js', 'Flutter', 'Firebase', 'Docker', 'Redis'] },
  { title: 'Web & API', items: ['REST APIs', 'Auth & authorization', 'Input validation', 'TLS', 'SQLi / XSS defense'] },
  { title: 'Infrastructure', items: ['Linux', 'Windows', 'CI/CD security', 'eBPF / nftables', 'Google Cloud'] },
  { title: 'AI', items: ['AI-assisted security research', 'Agentic AI workflows', 'LLM automation', 'Deep learning', 'Explainable AI'] },
]

export const TOOLS = [
  { id: 'burp', name: 'Burp Suite', detail: 'Inspect HTTP traffic and validate web and API security findings.', src: '/assets/tools-logo/images.png' },
  { id: 'terminal', name: 'Terminal', detail: 'Inspect logs, test endpoints, and automate routine checks.', src: '/assets/tools-logo/Terminalicon2.png' },
  { id: 'postman', name: 'Postman', detail: 'Organize API requests and verify authentication and response behavior.' },
  { id: 'nmap', name: 'Nmap', detail: 'Map hosts, ports, and services during network assessments.' },
  { id: 'wireshark', name: 'Wireshark', detail: 'Capture and inspect packets when troubleshooting network behavior.' },
] as const

export const LETTERS = [
  { org: 'University of Leiden', title: 'University of Leiden Appreciation Letter', src: '/assets/appriciation-letter/appreciation_letter_universityleiden.png' },
  { org: 'LG Electronics', title: 'LG Electronics Appreciation Letter', src: '/assets/appriciation-letter/appriciationfrom-lg.png' },
  { org: 'NASA', title: 'NASA Appreciation Letter', src: '/assets/appriciation-letter/appriciation-from-nasa.png' },
]

export const EDUCATION = {
  school: 'Pimpri Chinchwad University',
  where: 'Vadgaon, Pune',
  degree: 'B.Tech in Computer Science & Engineering',
  date: 'Sep 2023 – Present',
  grade: 'CGPA 9.0+',
}

// ── Impact ──

export const STATS = [
  { fig: 'Fig 0.1', stat: '4', title: 'Assigned CVEs', body: 'CVE-2025-61148 in a university ERP platform, CVE-2026-35678, CVE-2026-141297 in Postiz and CVE-2026-149994.' },
  { fig: 'Fig 0.2', stat: '100+', title: 'Organizations secured', body: 'Vulnerabilities found and responsibly disclosed across education, government and industry.' },
  { fig: 'Fig 0.3', stat: '150+', title: 'Institutions protected by one CVE', body: 'One zero-day in a city-wide education ERP, coordinated with the vendor until a patch shipped.' },
  { fig: 'Fig 0.4', stat: '0.983', title: 'ROC-AUC on held-out IoT devices', body: 'The SENTINEL anomaly detector, evaluated offline on N-BaIoT devices it never saw in training.' },
]

export const ORGS = [
  { name: 'PCU', src: '/assets/logo/PCU-logo.png' },
  { name: 'NASA', src: '/assets/logo/nasa.png' },
  { name: 'WHO', src: '/assets/logo/who.png' },
  { name: 'Adidas', src: '/assets/logo/adidas.png' },
]

// ── Advisories ──

export type Advisory = { id: string; severity?: 'Critical' | 'Reserved'; title: string; body: string; tags?: string[]; link?: { label: string; href: string } }

export const ADVISORIES: Advisory[] = [
  {
    id: 'CVE-2025-61148',
    severity: 'Critical',
    title: 'Zero-Day in University ERP Platform',
    body: 'Discovered and responsibly disclosed a critical zero-day in a widely deployed education ERP system, impacting 150+ colleges and universities across the city. Coordinated with the vendor until a patch was shipped.',
    tags: ['Zero-Day', 'Responsible Disclosure', '150+ Institutions'],
    link: { label: 'Read the Disclosure', href: 'https://medium.com/@Charon19d/how-i-hacked-all-universities-in-my-city-d6b8e320455c' },
  },
  {
    id: 'CVE-2026-35678',
    title: 'Web and API Authorization Issue',
    body: 'My second CVE, assigned by MITRE in April 2026 after coordinated disclosure of an authorization flaw. A full write-up will follow once the vendor is done remediating.',
    tags: ['Authorization', 'Coordinated Disclosure', 'Write-up Coming Soon'],
    link: { label: 'View CVE record', href: 'https://www.cve.org/CVERecord?id=CVE-2026-35678' },
  },
  {
    id: 'CVE-2026-141297',
    title: 'Postiz: AI Image Usage Limits',
    body: 'Credited as the reporter for a flaw in AI image usage limits. Fixed in Postiz v2.26.1.',
    link: { label: 'View CVE record', href: 'https://www.cve.org/CVERecord?id=CVE-2026-141297' },
  },
  {
    id: 'CVE-2026-149994',
    title: 'Credited Vulnerability Report',
    body: 'Credited as the reporter on this CVE. The affected product and technical details are on the official record.',
    link: { label: 'View CVE record', href: 'https://www.cve.org/CVERecord?id=CVE-2026-149994' },
  },
  {
    id: 'PSA-2026-2YC50K',
    title: 'Postiz: Notification Security',
    body: 'Credited as one of the reporters for a high-severity issue in notifications. Fixed in Postiz v2.25.2.',
    link: { label: 'View vendor advisory', href: 'https://gadvisory.org/advisories/PSA-2026-2YC50K' },
  },
  {
    id: 'Stalwart v1.2.4',
    title: 'Stalwart: Mail Delivery Test',
    body: 'Credited in the release notes for reporting a security issue in the live mail delivery test. Fixed in v1.2.4.',
    link: { label: 'View release notes', href: 'https://github.com/stalwartlabs/stalwart/releases/tag/v1.2.4' },
  },
]

export const HALL_OF_FAME: { name: string; href?: string }[] = [
  { name: 'NASA Hall of Fame' },
  { name: 'WHO Recognition' },
  { name: 'Mercedes-Benz' },
  { name: 'LG Electronics: letters of appreciation' },
  { name: 'NFL' },
  { name: 'Leiden University: letter of appreciation' },
  { name: 'Arçelik Global Hall of Fame 2026', href: 'https://www.arcelikglobal.com/en/vulnerability-disclosure-hall-of-fame/2026-vulnerability-disclosure-hall-of-fame/' },
  { name: 'Utrecht University Hall of Fame', href: 'https://www.uu.nl/organisatie/it/hall-of-fame-verantwoorde-openbaarmaking' },
  { name: 'Kahf VDP: certificate of recognition' },
  { name: 'Harvard University' },
  { name: 'Adidas' },
  { name: 'Eduplus' },
]

// ── Projects ──

export type Project = { name: string; date: string; sub: string; body: string; tech: string[]; active?: boolean; links?: { label: string; href: string }[] }

export const PROJECTS: Project[] = [
  {
    name: 'SENTINEL',
    date: 'Jan 2026 – Present',
    sub: 'Local IoT Security Appliance',
    body: 'An IoT monitoring system that sits between the router and the home network for device discovery, anomaly detection and real-time dashboard alerts. Packet capture and device fingerprinting feed a FastAPI backend, which streams events to a React dashboard over WebSockets. The anomaly detector reached 0.983 ROC-AUC on held-out N-BaIoT devices (an offline dataset result). It runs locally, with no cloud.',
    tech: ['Python', 'FastAPI', 'React', 'WebSockets', 'Redis', 'SQLite', 'Docker', 'LSTM', 'nftables'],
    active: true,
    links: [
      { label: 'Source on GitHub', href: 'https://github.com/sharma19d/SENTINAL' },
      { label: 'Evaluation results', href: 'https://github.com/sharma19d/SENTINAL/blob/main/research/results/summary_models.json' },
    ],
  },
  {
    name: 'Destroyer Project',
    date: 'Aug 2025 – Jan 2026',
    sub: 'Secure Data Wiping for IT Asset Recycling',
    body: 'A Windows and Linux data-erasure tool with a REST API, an interactive CLI and an asynchronous wipe engine. Device selection, wipe execution and report generation are kept separate, and every wipe produces an auditable PDF report with a QR code and SHA-256 log hashes for verification.',
    tech: ['Python', 'Flask', 'ReportLab', 'REST API'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/sharma19d/DESTROYER3' }],
  },
  {
    name: 'DDoS Detection ML Model',
    date: 'June 2024 – Oct 2024',
    sub: 'Cybersecurity Research – Deep Learning, Explainable AI',
    body: 'Trained a hybrid machine learning and deep learning framework integrating Logistic Regression, Random Forest, Neural Networks, and Genetic Algorithms to detect low- and high-rate DDoS attacks, achieving 99.35% accuracy.',
    tech: ['Deep Learning', 'Explainable AI', 'SDN'],
  },
  {
    name: 'Hybrid EMP-Cyber Warfare',
    date: 'April 2024 – May 2024',
    sub: 'High Voltage Electromagnetic wave system',
    body: 'Engineered a 100kV Marx Generator with a helical coil to induce transient EMP surges on unshielded IoT devices, integrated with a cyber warfare layer featuring deauth attacks, rogue APs, and WPA2 brute-forcing.',
    tech: ['Hardware Design', 'RF Attacks', 'Hashcat'],
  },
]

// ── Experience ──

type Experience = {
  role: string
  company: string
  date: string
} & (
  | { points: string[] }
  | { summary: string; work: { title: string; detail: string }[]; stack: string[] }
)

export const EXPERIENCE: Experience[] = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Fiinny (Remote)',
    date: 'May 2026 – Present',
    summary: 'Designed the architecture for KrishiDukan, a marketplace for multiple sellers, and built features across its Next.js web app, Flutter app, and Firebase backend.',
    work: [
      { title: 'Marketplace and inventory', detail: 'Built seat licensing, stock and discount controls, brand storefronts, map search, and delivery coverage. Kept order and invoice data consistent across web and mobile.' },
      { title: 'Payments and seller payouts', detail: 'Verified Razorpay payments on the backend, reconciled UPI transactions, and recovered orders when customers left checkout. Handled repeated payment events, refunds, and automated seller payouts through Razorpay Route.' },
      { title: 'Fulfillment and tracking', detail: 'Compared Shiprocket and Delhivery rates to book shipments, rerouted orders when sellers declined them, and added refunds for orders that could not be fulfilled within 24 hours. Added WhatsApp shipment tracking and a self-delivery fallback.' },
      { title: 'Retailer and field sales tools', detail: 'Built a retailer portal with invitations, read-only analytics, PDF invoices, and a ledger. Built field sales tools for billing, outstanding dues, GPS visit routes, attendance, expenses, and reporting.' },
      { title: 'Access control and reliability', detail: 'Strengthened access rules for seller verification and payout records, enforced license checks, and used webhook events to keep order statuses current. Cached frequently accessed data to reduce repeat Firestore reads.' },
    ],
    stack: ['Next.js', 'Flutter', 'Firebase Auth', 'Firestore', 'Cloud Functions', 'Razorpay', 'Shiprocket', 'Delhivery'],
  },
  {
    role: 'Independent Security Researcher',
    company: 'Security research (Remote)',
    date: 'Jan 2025 – Present',
    points: [
      'Coordinated disclosure of web and API security issues, credited in four CVEs: CVE-2025-61148, CVE-2026-35678, CVE-2026-141297 and CVE-2026-149994.',
      'Acknowledged by NASA, WHO, NFL, Mercedes-Benz, LG and Eduplus, with letters of appreciation from NASA, LG and Leiden University.',
    ],
  },
  {
    role: 'Penetration Testing Intern',
    company: 'Shadowfox Security (Remote)',
    date: 'Mar 2024 – Apr 2024',
    points: [
      'Performed penetration testing on intentionally vulnerable web applications.',
      'Conducted Wi-Fi security assessments and simulated real-world attack scenarios.',
      'Practiced SQL injection, XSS, and other common web exploits.',
      'Documented vulnerabilities and provided detailed mitigation reports.',
    ],
  },
]

export const CERTIFICATIONS = [
  { name: 'APIsec Certified Practitioner', issuer: 'APIsec', href: 'https://www.credly.com/badges/f3c6a0c1-a639-40fb-b2fe-98b00b586645/public_url' },
  {
    name: 'Certified Network Security Practitioner (CNSP)',
    issuer: 'The SecOps Group',
    href: 'https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXb/M8HhJHdrnS96Lg/kcfcjl+uYJIC7uX45KD6lIjemaivk5fncuA7FcFKwrO+1uLyP2P2KM6SYe2guHzZKg9Qo=',
  },
  { name: 'Certified Web Security Expert', issuer: 'Hackviser', href: 'https://hackviser.com/verify?id=HV-CWSE-1LOG661I' },
  { name: 'Certified Associate Penetration Tester', issuer: 'Hackviser', href: 'https://hackviser.com/verify?id=HV-CAPT-ZJOJT9J5' },
  { name: 'Offensive Penetration Testing', issuer: 'Cybrary', href: 'https://app.cybrary.it/courses/api/certificate/CC-9c876a75-a5d1-4948-a96c-93955505b49e/view' },
  { name: 'Google Cybersecurity Specialization', issuer: 'Google / Coursera', href: 'https://www.coursera.org/account/accomplishments/specialization/certificate/PELSAU92G4DE' },
  {
    name: 'Master Cybersecurity Management',
    issuer: 'LinkedIn Learning',
    href: 'https://www.linkedin.com/learning/certificates/63c27db7772fc713737f2fb24581b2e2c0ca43764e952a519e969562ea0921c1?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3Brks2cv2KSWC%2FJNX89cn3Kg%3D%3D',
  },
]

// ── Gallery ──

const G = '/assets/gallary/'
export const GALLERY = [
  '1698140303490.jpg',
  '1714816410874.jpg',
  '1715487954125.jpg',
  '1715487954262.jpg',
  '1715487961362.jpg',
  '1741756243493.jpg',
  '1741756247383.jpg',
  '33333.jpg.jpeg',
  '44444.jpg.jpeg',
  '1741756247745.jpg',
  '1741756247873.jpg',
  '1741756251103.jpg',
  '1741756251369.jpg',
  '1764480167658.jpg',
  '1765193894728.jpg',
  '5555.jpg.jpeg',
  '6666.png',
  '77777.png',
  'IMG-20260822-WA0006.jpg.jpeg',
].map((f) => G + f)

// ── Writing ──

export const VIDEOS = [
  {
    title: 'What is adb android debugger | mobile application pentesting',
    body: 'Android Debug Bridge (ADB) is one of the most powerful tools for Android developers, bug hunters, and security testers.',
    href: 'https://www.youtube.com/watch?v=BRxCueP1lj0&t=1061s',
    thumb: 'https://img.youtube.com/vi/BRxCueP1lj0/maxresdefault.jpg',
  },
  {
    title: 'Static and dynamic Analysis in android application pentesting',
    body: "In mobile security, tools don't find vulnerabilities — thinking does. We break down Static vs Dynamic Analysis.",
    href: 'https://www.youtube.com/watch?v=mfD3gmahJuA&t=202s',
    thumb: 'https://img.youtube.com/vi/mfD3gmahJuA/maxresdefault.jpg',
  },
]

export const ARTICLES = [
  { title: 'New Web Feature Gone Wrong: SQL Injection', body: 'A deep dive into how a newly shipped web feature ended up exposing a critical SQL injection vulnerability.', href: 'https://medium.com/@Charon19d/new-web-feature-gone-wrong-sql-injection-3fcd07ff65f2' },
  { title: 'NASA HOF: How did I get this', body: 'My journey to being recognized in the NASA Hall of Fame for discovering and reporting critical vulnerabilities.', href: 'https://medium.com/@Charon19d/nasa-hof-how-did-i-got-this-6bec416a51da' },
  { title: 'Have you ever hacked a Library system?', body: 'A unique penetration test walking through the exploitation of a physical and digital library infrastructure.', href: 'https://medium.com/@Charon19d/have-you-ever-hacked-library-system-610b34cd3797' },
  { title: 'How I hacked all universities in my city', body: 'A deep dive into discovering a critical zero-day vulnerability (CVE-2025-61148) that impacted over 150+ colleges.', href: 'https://medium.com/@Charon19d/how-i-hacked-all-universities-in-my-city-d6b8e320455c' },
  { title: 'Balancing Cybersecurity studies with College Life', body: 'Personal insights and time-management strategies on balancing intensive security research alongside a 9+ CGPA.', href: 'https://medium.com/@Charon19d/balancing-cybersecurity-studies-with-college-life-2f4c0065f24a' },
]

// ── Landing ──

/** The id of an advisory's card on the Research page: CVE-2026-149994 → cve-2026-149994. */
export const advisoryAnchor = (id: string) => id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** Every CVE credited to me, newest last. */
export const CVES = ['CVE-2025-61148', 'CVE-2026-35678', 'CVE-2026-141297', 'CVE-2026-149994']

export const LANDING = {
  set: { title: 'The record.', description: 'Every highlight is live: press, drag and open them. Each one leads to the full story.' },
  proof: ['4 CVEs', 'NASA Hall of Fame', 'WHO', 'Mercedes-Benz', 'LG'],
  contact: {
    title: 'Ready to secure your infrastructure?',
    description: "I'm always open to discussing web security, penetration testing, or unique project opportunities.",
  },
}

/** What the current role is, for the "Currently" popover. */
export const FIINNY_SECTION = 'fiinny'

export const NOW = {
  label: 'Now at Fiinny',
  href: `/experience#${FIINNY_SECTION}`,
  title: 'Full Stack Developer Intern',
  where: 'Fiinny · Remote · May 2026 – Present',
  points: ['Architecture and Flutter app for the KrishiDukan marketplace', 'Backend-verified Razorpay payments and order recovery', 'Fulfillment routing, refunds and automated seller payouts'],
}

export const WHOAMI = `const vinay = {
  role: 'Application Security Researcher',
  focus: ['AppSec', 'API Security', 'Responsible Disclosure'],
  cves: ['CVE-2025-61148', 'CVE-2026-35678', 'CVE-2026-141297', 'CVE-2026-149994'],
  recognizedBy: ['NASA', 'WHO', 'Mercedes-Benz', 'LG'],
  openTo: 'security research & collaborations',
}

// researcher / builder / defender`
