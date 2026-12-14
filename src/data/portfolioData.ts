import type { HeroHotspotId } from '../three/heroDiorama';

export type SkillCategory = 'all' | 'servers' | 'security' | 'cloud' | 'ops';

export const RESUME_PDF_URL = '/assets/aistudio/Jainil_Khatri_Resume_d8936815.pdf';

export const CONTACT_INFO = {
  fullName: 'Jainil Dipakkumar Khatri',
  shortName: 'Jainil Khatri',
  email: 'jainilko1@gmail.com',
  location: 'Ahmedabad, Gujarat, India',
  domain: 'jainilkhatri.vercel.app',
  linkedin: 'https://www.linkedin.com/in/jainil-khatri-',
  github: 'https://github.com/tryjk',
};

export interface HeroHotspotInfo {
  id: HeroHotspotId;
  label: string;
  title: string;
  detail: string;
}

export const AVATAR_INTRO = {
  greeting: 'Hi, I am Jainil Dipakkumar Khatri —',
  role: 'IT System & Security Administrator · TechMonarch Infocom LLP',
  summary:
    'an IT Infrastructure & Security specialist who loves a good challenge, whether it’s untangling a rogue Layer 2 network loop, governing Microsoft 365, or fine-tuning endpoint security. When I’m not hunting down tickets or scripting automation, I’m usually cooking from scratch or yelling at the TV during a close cricket match.',
};

export const HERO_HOTSPOTS: HeroHotspotInfo[] = [
  {
    id: 'avatar',
    label: 'Jainil (Intro)',
    title: 'Hi, I am Jainil — IT System & Security Administrator',
    detail:
      'M.Sc. Cyber Security specialist managing hybrid Windows Servers, UTM firewalls, Tactical RMM & Action1 automation, and 99.9% uptime SLAs. Click my 3D avatar for my full intro.',
  },
  {
    id: 'workstation',
    label: 'Linux Ops Rig',
    title: 'Dual-Monitor RMM & SIEM Console',
    detail:
      'Daily-driving Zorin OS while orchestrating Tactical RMM, Action1 patching, and Splunk log visibility.',
  },
  {
    id: 'server',
    label: '4U Server Rack',
    title: 'Hybrid Windows Server & ADDS',
    detail:
      'Administering Windows Server 2012–2019, Group Policy (GPO), and Entra ID across 40+ enterprise platforms.',
  },
  {
    id: 'firewall',
    label: 'UTM Firewall',
    title: 'Sophos, WatchGuard & pfSense Defense',
    detail:
      'Hardening network perimeters with Site-to-Site VPNs, VLAN segmentation, and Snort IDS inspection.',
  },
  {
    id: 'coffee',
    label: 'Black Coffee',
    title: '6:30 AM Cold Brew & Uptime Fuel',
    detail:
      'Home resistance training and black coffee before the international L1/L2 ticket queue opens.',
  },
];

export interface SkillDomain {
  id: string;
  category: Exclude<SkillCategory, 'all'>;
  title: string;
  items: string[];
  highlight: string;
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'server-directory',
    category: 'servers',
    title: 'Server & Directory Services',
    items: [
      'Windows Server (2012–2019)',
      'Active Directory (ADDS)',
      'Group Policy (GPO)',
      'DNS / DHCP',
      'SSO',
      'Entra ID (Azure AD)',
    ],
    highlight: 'Identity lifecycle and domain policy hardening across 40+ platforms.',
  },
  {
    id: 'network-security',
    category: 'security',
    title: 'Network & Security Operations',
    items: [
      'Sophos UTM',
      'WatchGuard Firebox',
      'pfSense',
      'Site-to-Site VPNs',
      'VLAN Segmentation',
      'Cynet & NPAV EDR',
      'Splunk & Snort IDS',
    ],
    highlight: 'Perimeter firewall defense, traffic inspection, and rapid threat containment.',
  },
  {
    id: 'cloud-saas',
    category: 'cloud',
    title: 'Cloud & SaaS Administration',
    items: [
      'Microsoft 365 Portal',
      'Exchange Online',
      'SharePoint & OneDrive',
      'Teams Governance',
      'AWS Lambda',
      'EventBridge, SES & IAM',
    ],
    highlight: 'Scalable workspace licensing, permissions governance, and serverless pipelines.',
  },
  {
    id: 'endpoint-rmm',
    category: 'cloud',
    title: 'Endpoint & Patch Orchestration',
    items: [
      'Tactical RMM',
      'Action1 Patch Management',
      'Automated Script Deployment',
      'System Health Monitoring',
      'SOP Documentation',
      'Linux (Zorin OS)',
    ],
    highlight: 'Zero-click recurring patch orchestration and standardized operating runbooks.',
  },
  {
    id: 'service-delivery',
    category: 'ops',
    title: 'Service Delivery & Global Helpdesk',
    items: [
      'L1/L2 Technical Support',
      'International Live Chat & Voice',
      'Strict SLA Management',
      'Hardware Provisioning',
      'IT Asset Management (ITAM)',
    ],
    highlight: 'High-volume omnichannel resolution maintaining 99.9% uptime targets.',
  },
  {
    id: 'voip-telephony',
    category: 'ops',
    title: 'VoIP & Cloud Telephony',
    items: [
      'RingCentral',
      'Aircall',
      'Dialer Setup',
      'Lead Rechunking',
      'IVR & Call Routing Workflows',
    ],
    highlight: 'Enterprise voice routing and campaign dialer workflows at 99.9% voice uptime.',
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'techmonarch-admin',
    period: '03/2025 – Present',
    role: 'IT System / Security Administrator',
    company: 'TechMonarch Infocom LLP',
    location: 'Ahmedabad, India',
    bullets: [
      'Administer Windows Server (2012–2019), Active Directory (ADDS), Group Policies, and Entra ID access controls across 40+ integrated enterprise platforms.',
      'Provision and harden perimeter networks with Sophos, WatchGuard Firebox, and pfSense UTM firewalls, Site-to-Site VPNs, and VLAN segmentation.',
      'Automate enterprise patch management, script deployment, and health reporting using Tactical RMM and Action1 alongside Cynet/NPAV EDR.',
      'Manage Microsoft 365 subscriptions, Exchange Online, SharePoint/OneDrive permissions, RingCentral/Aircall VoIP queues (99.9% voice uptime), and international L1/L2 SLA operations.',
    ],
  },
  {
    id: 'techmonarch-intern',
    period: '08/2024 – 02/2025',
    role: 'System Administrator Intern',
    company: 'TechMonarch Infocom LLP',
    location: 'Ahmedabad, India',
    bullets: [
      'Served as primary point of contact for technical support, tracking tickets and delivering direct client troubleshooting.',
      'Conducted weekly on-site client visits for hands-on infrastructure resolution and system documentation updates.',
      'Led IT Asset Management (ITAM), new device provisioning, and L2 escalations alongside Senior Engineers.',
    ],
  },
  {
    id: 'cyberdojo-intern',
    period: '02/2024 – 04/2024',
    role: 'Cyber Security Research Intern',
    company: 'CyberDojo',
    location: 'Gandhinagar, India',
    bullets: [
      'Monitored system logs and detected malicious attack patterns using Splunk SIEM and Snort IDS.',
      'Configured pfSense firewall rule sets to govern inbound and outbound LAN traffic for client environments.',
      'Authored analytical security visibility reports and collaborated with team leads on threat-hunting workflows.',
    ],
  },
];

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  stack: string;
  summary: string;
  architecture: string[];
  githubUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aws-notifier',
    category: 'Cloud & Automation',
    title: 'AWS Serverless Automated Notification System',
    stack: 'AWS Lambda · EventBridge · SES · IAM',
    summary:
      'Cost-effective, event-driven serverless pipeline fetching daily API payloads and dispatching scheduled notifications with zero server maintenance.',
    architecture: [
      'EventBridge cron schedule invokes a lightweight AWS Lambda runtime without idle compute overhead.',
      'Scoped least-privilege IAM execution role restricts permissions solely to CloudWatch logging and verified SES identities.',
      'Regional service orchestration ensures resilient retries and hands-off daily delivery.',
    ],
    githubUrl: 'https://github.com/tryjk/Aws-Daily-Quote',
  },
  {
    id: 'secure-vault',
    category: 'Endpoint Security',
    title: 'Secure Vault — Self-Destructive Encrypted Folder',
    stack: 'Windows 10 Security · Access Control · Tamper Defense',
    summary:
      'Lightweight defense-in-depth Windows vault featuring a Secure Unlock flow and automated data-wipe triggers upon brute-force attempts or tampering.',
    architecture: [
      'Locks protected payloads behind an authenticated Secure Unlock wrapper with strict attempt counting.',
      'Monitors unauthorized directory tampering and repeated authentication failures to arm a deterministic self-destruct wipe.',
      'Designed for minimal coding overhead while delivering practical local endpoint data protection.',
    ],
  },
  {
    id: 'campus-leadership',
    category: 'Leadership & Community',
    title: 'Vice-President & Event Lead',
    stack: 'Techlavya (Tech Club) · Knight (Management Club)',
    summary:
      'Led strategic planning, technical workshops, vendor negotiations, and university-wide fest logistics across technology and management student organizations.',
    architecture: [
      'Vice-President, Techlavya: Directed strategic club roadmap, member mentorship, and hands-on technical workshops.',
      'Event Lead, Knight: Spearheaded university fest logistics, sponsorship acquisition, and cross-functional coordination.',
    ],
  },
];

export interface OffClockItem {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  body: string;
}

export const OFF_CLOCK_ITEMS: OffClockItem[] = [
  {
    id: 'cooking',
    kicker: 'Kitchen & Fuel',
    title: 'Enthusiastic Home Cook',
    subtitle: 'Clean Prep · Black Coffee & Cold Brew',
    body: 'Treating the kitchen like a production lab—experimenting with bold flavors, clean vegetarian cooking, and zero takeout dependency. Every morning starts at 6:30 AM with resistance training and black coffee before the ticket queue opens.',
  },
  {
    id: 'cricket',
    kicker: 'Pitch & Banter',
    title: 'Passionate About Cricket',
    subtitle: 'IPL · International Cricket · Box Cricket',
    body: 'Deep into IPL and international cricket—backing teams that deliver under pressure and never missing a close finish. Regular on the box cricket turf and pickleball/badminton courts.',
  },
  {
    id: 'linux',
    kicker: 'Daily Driver',
    title: 'Open-Source & Dawn Rides',
    subtitle: 'Zorin OS · Solo Rides',
    body: 'Daily-driving Linux (Zorin OS) on my personal workstation, automating repetitive admin tasks, and unwinding with early-morning solo rides and acoustic Bollywood playlists after high-pressure L2 escalations.',
  },
];

export const EDUCATION_CREDENTIALS = [
  {
    period: '2024 – 2026',
    title: 'M.Sc. in Infrastructure Management and Cyber Security',
    institution: 'Gujarat University',
    type: 'Postgraduate Degree',
  },
  {
    period: '2021 – 2024',
    title: 'B.Sc. in Infrastructure Management and Cyber Security',
    institution: 'Gujarat University',
    type: 'Undergraduate Degree',
  },
  {
    period: '2024',
    title: 'Certified Ethical Hacking Essentials (EHE)',
    institution: 'EC-Council',
    type: 'Certification',
  },
];

export const HERO_METRICS = [
  { value: '99.9%', label: 'Production & Voice Uptime SLA' },
  { value: '40+', label: 'Enterprise Platforms Governed' },
  { value: 'L1 / L2', label: 'Global Helpdesk & SLA Operations' },
  { value: 'M.Sc.', label: 'Infrastructure & Cyber Security' },
];
