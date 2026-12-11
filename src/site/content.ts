// Everything the portfolio says, in one place. Pages read from here; the layout never holds copy.

export const PERSON = {
  name: 'Vinay Sharma',
  role: 'Security Researcher',
  title: 'Application Security Engineer',
  email: 'vinayyssharma17@gmail.com',
  cv: '/assets/ressume/Vinay_Sharma_Resume.pdf',
  photo: '/personal-photo.png',
  linkedin: 'https://linkedin.com/in/vinay19d/',
  github: 'https://github.com/sharma19d',
  githubUser: 'sharma19d',
  medium: 'https://medium.com/@Charon19d',
  youtube: 'https://www.youtube.com/watch?v=BRxCueP1lj0',
}

export const HERO = {
  line: 'Vinay Sharma.',
  subtitle: 'Security researcher who breaks things to make them safer.',
  roles: ['Security Engineer', 'Penetration Tester', 'Bug Hunter', 'Builder'],
  slide: 'Slide to explore',
  opening: 'Opening',
}

/** The band above the header on the landing page. */
export const BAND = 'Discovered critical vulnerabilities for NASA · WHO · Harvard University · Adidas'

export type GroupId = 'start' | 'research' | 'work' | 'more'
export const GROUPS: { id: GroupId; title: string }[] = [
  { id: 'start', title: 'Get started' },
  { id: 'research', title: 'Research' },
  { id: 'work', title: 'Work' },
  { id: 'more', title: 'More' },
]

export type Page = { slug: string; group: GroupId; title: string; description: string }

export const PAGES: Page[] = [
  { slug: 'about', group: 'start', title: 'About', description: 'Security researcher and B.Tech Computer Science student. I find how systems break, and help make them secure.' },
  { slug: 'impact', group: 'start', title: 'Impact', description: 'Published CVEs, organizations secured, and the numbers behind the research.' },
  { slug: 'advisories', group: 'research', title: 'Advisories', description: 'Publicly registered vulnerabilities and official recognitions from my research.' },
  { slug: 'recognition', group: 'research', title: 'Hall of Fame', description: 'Organizations that acknowledged my responsible disclosures.' },
  { slug: 'projects', group: 'work', title: 'Projects', description: 'Featured work, from an agentic AI IoT firewall to a 100kV Marx generator.' },
  { slug: 'experience', group: 'work', title: 'Experience', description: 'Where I have built and broken things for a living.' },
  { slug: 'certifications', group: 'work', title: 'Certifications', description: 'Credentials in API, network and web security.' },
  { slug: 'gallery', group: 'more', title: 'Gallery', description: 'Moments from hackathons, team wins, and prize distributions.' },
  { slug: 'writing', group: 'more', title: 'Writing', description: 'Sharing my cybersecurity knowledge and research through videos and articles.' },
  { slug: 'contact', group: 'more', title: 'Contact', description: "I'm always open to discussing web security, penetration testing, or unique project opportunities." },
]

export const pageBySlug = (slug: string) => PAGES.find((p) => p.slug === slug)
export const pathOf = (p: Page) => `/${p.slug}`

// ── About ──

export const ABOUT = [
  "I'm a Security Researcher and B.Tech Computer Science student at Pimpri Chinchwad University. I enjoy finding security flaws, understanding how systems break, and helping make them more secure.",
  'My research has been recognized by organizations including NASA, WHO, Harvard University, and Eduplus. My published CVE credits include **CVE-2025-61148** (EduplusCampus) and **CVE-2026-141297** (Postiz).',
  "Beyond cybersecurity, I love building things from custom hardware projects to security-focused software. Whether it's experimenting with hardware resilience or creating secure data-wiping solutions, I'm always looking for new ways to learn and solve real-world problems.",
]

export const ARSENAL = [
  { title: 'Offensive security', items: ['Pentesting', 'Web Security', 'Burp Suite', 'Metasploit', 'OWASP Top 10'] },
  { title: 'Secure engineering', items: ['Secure Code Review', 'Threat Modeling', 'API Security', 'DevSecOps'] },
  { title: 'Systems', items: ['Networking Protocols', 'MITRE ATT&CK', 'Scripting', 'Automation'] },
]

export const TOOLS = [
  { name: 'Kali Linux', src: '/assets/tools-logo/Kali-dragon-icon.svg.png' },
  { name: 'Terminal', src: '/assets/tools-logo/Terminalicon2.png' },
  { name: 'Burp Suite', src: '/assets/tools-logo/images.png' },
  { name: 'Postman', src: '/assets/tools-logo/f5f43386-11d9-4978-b8f0-1497a875881e.webp' },
  { name: 'Metasploit', src: '/assets/tools-logo/metasploit-framework-logo.svg.png' },
]

export const LETTERS = [
  { org: 'University of Leiden', title: 'University of Leiden Appreciation Letter', src: '/assets/appriciation-letter/appreciation_letter_universityleiden.png' },
  { org: 'LG Electronics', title: 'LG Electronics Appreciation Letter', src: '/assets/appriciation-letter/appriciationfrom-lg.png' },
  { org: 'NASA', title: 'NASA Appreciation Letter', src: '/assets/appriciation-letter/appriciation-from-nasa.png' },
]

// ── Impact ──

export const STATS = [
  { fig: 'Fig 0.1', stat: '2', title: 'Published CVEs', body: 'CVE-2025-61148 in a university ERP platform and CVE-2026-141297 in Postiz.' },
  { fig: 'Fig 0.2', stat: '100+', title: 'Organizations secured', body: 'Vulnerabilities found and responsibly disclosed across education, government and industry.' },
  { fig: 'Fig 0.3', stat: '150+', title: 'Institutions protected by one CVE', body: 'One zero-day in a city-wide education ERP, coordinated with the vendor until a patch shipped.' },
  { fig: 'Fig 0.4', stat: '99.35%', title: 'DDoS detection accuracy', body: 'A hybrid ML and deep learning framework for low- and high-rate DDoS attacks.' },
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
    severity: 'Reserved',
    title: 'Coordinated Disclosure in Progress',
    body: 'My second registered CVE. Technical details are withheld while the vendor completes remediation — the full advisory and write-up will be published once coordinated disclosure concludes.',
    tags: ['Under Embargo', 'Responsible Disclosure', 'Write-up Coming Soon'],
  },
  {
    id: 'CVE-2026-141297',
    title: 'Postiz: AI Image Usage Limits',
    body: 'Credited as the reporter for a flaw in AI image usage limits. Fixed in Postiz v2.26.1.',
    link: { label: 'View CVE record', href: 'https://www.cve.org/CVERecord?id=CVE-2026-141297' },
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
  { name: 'Arçelik Global Hall of Fame 2026', href: 'https://www.arcelikglobal.com/en/vulnerability-disclosure-hall-of-fame/2026-vulnerability-disclosure-hall-of-fame/' },
  { name: 'Utrecht University Hall of Fame', href: 'https://www.uu.nl/organisatie/it/hall-of-fame-verantwoorde-openbaarmaking' },
  { name: 'NASA Hall of Fame' },
  { name: 'WHO Recognition' },
  { name: 'Harvard University' },
  { name: 'Adidas' },
  { name: 'NFL' },
  { name: 'Eduplus' },
]

// ── Projects ──

export const PROJECTS = [
  {
    name: 'SENTINEL',
    date: 'April 2026 – Present',
    sub: 'Agentic AI IoT Security System',
    body: 'A consumer-grade, plug-and-play network security appliance powered by a multi-agent AI system. It sits inline between the router and home network to automatically discover IoT devices, detect anomalies using an LSTM model, classify threats via a local LLM mapped to MITRE ATT&CK, deploy honeypots to trap attackers, and enforce firewall rules in real time. Designed to run entirely on a Raspberry Pi 5 with no cloud dependency.',
    tech: ['Python', 'LangGraph', 'Gemma 4', 'LSTM', 'eBPF / XDP', 'FastAPI', 'Next.js', 'MITRE ATT&CK'],
    active: true,
  },
  {
    name: 'Destroyer Project',
    date: 'Aug 2025 – Jan 2026',
    sub: 'Secure Data Wiping for Trustworthy IT Asset Recycling',
    body: 'Engineered a cross-platform data destruction software for Linux and Windows using Python and Flask, featuring a REST API, interactive CLI, and an asynchronous wipe engine supporting multiple erasure standards.',
    tech: ['Python', 'Flask', 'REST API'],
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

export const EXPERIENCE = [
  {
    role: 'Full Stack Developer Intern',
    company: 'Fiinny (Remote)',
    date: 'May 2026 – Present',
    points: [
      'Designing and developing secure backend systems and RESTful APIs, implementing robust authentication and input validation to mitigate OWASP Top 10 risks.',
      'Contributing to frontend/UI development with an emphasis on preventing client-side vulnerabilities like XSS, CSRF, and open redirects.',
      'Identifying, debugging, and patching security and performance bottlenecks across the full technology stack.',
      'Refactoring code to improve database query safety, system performance, scalability, and general code quality.',
      'Participating in secure application deployment processes, emphasizing safe secret management, HTTPS configurations, and container hardening.',
      'Developing secure mobile elements using Flutter, ensuring encrypted local storage and safe API communication.',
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

export const LANDING = {
  set: { title: 'The work.', description: 'Advisories, projects and research. Each page holds one part of it, so finding what you need takes a second.' },
  facts: { title: 'Built to find what others miss' },
  contact: {
    title: 'Ready to secure your infrastructure?',
    description: "I'm always open to discussing web security, penetration testing, or unique project opportunities.",
  },
}

export const WHOAMI = `const vinay = {
  role: 'Application Security Engineer',
  focus: ['VAPT', 'API Security', 'Secure Code Review'],
  cves: ['CVE-2025-61148', 'CVE-2026-141297'],
  recognizedBy: ['NASA', 'WHO', 'Harvard University'],
  openTo: 'security research & collaborations',
}

// researcher / builder / defender`
