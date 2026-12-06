export type JourneyKind = "study" | "work" | "travel" | "award" | "project";

export interface JourneyPoint {
  label: string;
  coords: [number, number];
}

export interface JourneyStop {
  id: string;
  kind: JourneyKind;
  date: string;
  sortKey: string;
  title: string;
  place: string;
  description: string;
  points: JourneyPoint[];
  drawRoute?: boolean;
}

export interface Project {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  badge?: string;
  year: string;
  art: "shop" | "website" | "coding" | "jam" | "games";
  featured?: boolean;
  stats?: { value: string; label: string }[];
}

export interface Award {
  year: string;
  title: string;
  issuer: string;
  description: string;
}

export const profile = {
  name: "Jiaqi Zhao",
  shortName: "JZ",
  role: "Builder, student, shopkeeper.",
  email: "givilamer2@gmail.com",
  phone: "+31 6 5723 7881",
  phoneHref: "+31657237881",
  location: "Enschede, Netherlands",
  hometown: "Singapore",
  nationality: "Singaporean",
  status: "Third-year BSc Business Information Technology, University of Twente",
  lede: "I run a small ecommerce business, study business and IT, and make things with code. Sometimes those things turn into games.",
  intro:
    "Currently finishing a BSc in Business Information Technology at the University of Twente. Before that: a year at SUTD, two gap years, and a lot of trains.",
  cvPath: "Jiaqi-Zhao-CV.pdf",
  siteUpdated: "December 2026",
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Awards", href: "#awards" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const heroStats = [
  { label: "Founder", value: "Quality Builds", note: "Since 2021" },
  { label: "Studying", value: "BSc BIT, UTwente", note: "GPA 8.0" },
  { label: "Based", value: "Enschede, NL", note: "From Singapore" },
];

export const heroDetours = [
  { year: "2021", text: "Thailand — cultural exchange" },
  { year: "2023", text: "Vietnam, India, Indonesia" },
  { year: "2024", text: "Europe — solo, by train" },
];

export const projects: Project[] = [
  {
    id: "quality-builds",
    eyebrow: "Ecommerce · Since 2021",
    title: "Quality Builds",
    description:
      "A one-person Shopee store selling mechanical keyboards and peripherals in Singapore. I handle sourcing, pricing, listings, customer service and the books; a 3PL handles the parcels. It pays my tuition in the Netherlands.",
    tags: ["Ecommerce", "Operations", "Sourcing", "Graphic design"],
    badge: "Still running",
    year: "2021 — now",
    art: "shop",
    featured: true,
    stats: [
      { value: "3k+", label: "sold on the flagship listing" },
      { value: "4.9★", label: "average product rating" },
      { value: "2", label: "brands as official dealer" },
    ],
  },
  {
    id: "student-website",
    eyebrow: "University of Twente · 2026",
    title: "Best Student Website Project",
    description:
      "A four-person course project built against a client brief. I owned the Java + Postgres backend and was named the most impactful member. The module gave it the award for best student website project.",
    tags: ["Java", "Postgres", "Tomcat", "Team project"],
    badge: "Award winner",
    year: "2026",
    art: "website",
  },
  {
    id: "coding-championship",
    eyebrow: "NUS School of Computing · 2018",
    title: "A fighting AI that could hold its own",
    description:
      "Built a Python bot for a National Coding Championships challenge: two AIs enter, one leaves. Took first place in the local round and made the finals at NUS.",
    tags: ["Python", "AI", "Competition"],
    badge: "1st, local round",
    year: "2018",
    art: "coding",
  },
  {
    id: "global-game-jam",
    eyebrow: "Singapore · 2022",
    title: "One weekend, one snowball fight",
    description:
      "A 1v1 snowball game made with a small team during Global Game Jam. My first proper taste of shipping a playable idea under jam time pressure.",
    tags: ["Unity", "Game jam", "Team"],
    year: "2022",
    art: "jam",
  },
  {
    id: "games-wip",
    eyebrow: "Ongoing · Unity / Godot",
    title: "Small worlds, still under construction",
    description:
      "A few game prototypes are in the works — mostly tactical ideas and pixel-art experiments. Nothing public yet. This card is a promise to finish one.",
    tags: ["Unity", "Godot", "Pixel art"],
    badge: "WIP",
    year: "Now",
    art: "games",
  },
];

export const awards: Award[] = [
  {
    year: "2026",
    title: "Best Student Website Project Award",
    issuer: "University of Twente",
    description:
      "Awarded for the strongest website project in the fourth module. I led the backend and was named the most impactful member of the team.",
  },
  {
    year: "2026",
    title: "Entrepreneurial Experience Edubadge",
    issuer: "University of Twente",
    description:
      "Recognised for opportunity exploration, business modelling, validation and pitching — the formal version of running a shop for five years.",
  },
  {
    year: "2018",
    title: "National Coding Championships",
    issuer: "NUS School of Computing",
    description:
      "First team placing at the local event, then a place in the national finals at NUS with a Python fighting AI.",
  },
];

export const alsoOnTheShelf =
  "Singapore Mathematical Olympiad — Honourable Mention (2018) · Australian Mathematics Competition — Credit (2018)";

export const journeyStops: JourneyStop[] = [
  {
    id: "pioneer-jc",
    kind: "study",
    date: "2016 — 2018",
    sortKey: "2016-01",
    title: "Pioneer Junior College",
    place: "Singapore",
    description:
      "Graduated in 2018. Symphonic band, coding competitions, and a healthy amount of time in the school computer lab.",
    points: [{ label: "Pioneer Junior College, Singapore", coords: [1.3786, 103.7512] }],
  },
  {
    id: "coding-finals",
    kind: "award",
    date: "2018",
    sortKey: "2018-03",
    title: "National Coding Championships",
    place: "Singapore",
    description:
      "First team placing at the local round, then the national finals at NUS School of Computing.",
    points: [{ label: "NUS School of Computing, Singapore", coords: [1.2944, 103.7736] }],
  },
  {
    id: "quality-builds",
    kind: "work",
    date: "Apr 2021 — now",
    sortKey: "2021-04",
    title: "Started Quality Builds",
    place: "Singapore",
    description:
      "A sole proprietorship born in a bedroom: source the stock, build the listings, answer the messages, do the accounts. Still running, now with a 3PL handling fulfilment.",
    points: [{ label: "Quality Builds, Singapore", coords: [1.3521, 103.8198] }],
  },
  {
    id: "fact-thailand",
    kind: "travel",
    date: "Aug 2021",
    sortKey: "2021-08",
    title: "FACT cultural exchange",
    place: "Thailand",
    description:
      "FACTAY21 SSW × MUIC — a cultural exchange with SUTD in Thailand. Good conversations, new friends, and a lot of food.",
    points: [{ label: "Thailand", coords: [13.794, 100.323] }],
  },
  {
    id: "sutd-step",
    kind: "study",
    date: "Sep 2021 — Sep 2022",
    sortKey: "2021-09",
    title: "SUTD · STEP programme",
    place: "Singapore",
    description:
      "A year in a competitive, entrepreneurship-tied master's programme. Left after a year to study overseas.",
    points: [{ label: "Singapore University of Technology and Design", coords: [1.341, 103.963] }],
  },
  {
    id: "global-game-jam",
    kind: "project",
    date: "Jan 2022",
    sortKey: "2022-01",
    title: "Global Game Jam",
    place: "Singapore",
    description:
      "Made a 1v1 snowball game with a small team. Short deadline, questionable balance, very fun.",
    points: [{ label: "Global Game Jam, Singapore", coords: [1.3005, 103.8495] }],
  },
  {
    id: "vietnam",
    kind: "travel",
    date: "Jan 2023",
    sortKey: "2023-01",
    title: "Volunteering in Vietnam",
    place: "Vietnam",
    description:
      "A university volunteering trip in Vietnam — the first stop in a fairly restless 2023.",
    points: [{ label: "Vietnam", coords: [16.0471, 108.2062] }],
  },
  {
    id: "manali",
    kind: "travel",
    date: "May 2023",
    sortKey: "2023-05",
    title: "Mountaineering training",
    place: "Manali, India",
    description:
      "A mountaineering training course in Manali, Himachal Pradesh. Cold mornings, heavy packs, better views.",
    points: [{ label: "Manali, Himachal Pradesh, India", coords: [32.2432, 77.1892] }],
  },
  {
    id: "indonesia",
    kind: "travel",
    date: "Jul 2023",
    sortKey: "2023-07",
    title: "DTI × UPM FACT 2023",
    place: "Indonesia",
    description:
      "A cultural exchange programme in Indonesia with DTI and UPM. The second FACT trip, and a different kind of classroom.",
    points: [{ label: "Indonesia", coords: [-6.2088, 106.8456] }],
  },
  {
    id: "europe",
    kind: "travel",
    date: "Apr 2024",
    sortKey: "2024-04",
    title: "Solo backpacking, Europe",
    place: "Netherlands → Norway → Italy → Greece",
    description:
      "From the Netherlands up to Norway, then back down through Europe to Rome and Greece — partly to scout future universities, mostly to see what was out there.",
    points: [
      { label: "Enschede, Netherlands", coords: [52.2215, 6.8937] },
      { label: "Oslo, Norway", coords: [59.9139, 10.7522] },
      { label: "Rome, Italy", coords: [41.9028, 12.4964] },
      { label: "Athens, Greece", coords: [37.9838, 23.7275] },
    ],
    drawRoute: true,
  },
  {
    id: "utwente",
    kind: "study",
    date: "Sep 2024 — late 2027",
    sortKey: "2024-09",
    title: "University of Twente",
    place: "Enschede, Netherlands",
    description:
      "BSc Business Information Technology — a hybrid of computer science and business management. Current GPA 8.0; expected to graduate late 2027.",
    points: [{ label: "University of Twente, Enschede", coords: [52.2394, 6.8567] }],
  },
  {
    id: "website-award",
    kind: "award",
    date: "Apr 2026",
    sortKey: "2026-04",
    title: "Best Student Website Project",
    place: "University of Twente",
    description:
      "The fourth-module project took the course award. I built the Java + Postgres backend and was named the most impactful member.",
    points: [{ label: "University of Twente, Enschede", coords: [52.245, 6.864] }],
  },
  {
    id: "edubadge",
    kind: "award",
    date: "Jun 2026",
    sortKey: "2026-06",
    title: "Entrepreneurial Experience Edubadge",
    place: "University of Twente",
    description:
      "Awarded for demonstrating an entrepreneurial mindset across opportunity exploration, business modelling, validation and pitching.",
    points: [{ label: "University of Twente, Enschede", coords: [52.233, 6.878] }],
  },
];

export const journeyFilters: { id: "all" | JourneyKind; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "travel", label: "Travel" },
  { id: "study", label: "Study" },
  { id: "work", label: "Work" },
  { id: "project", label: "Projects" },
  { id: "award", label: "Awards" },
];

export type GanttTone = "blue" | "gold" | "clay";

export interface GanttBar {
  label: string;
  start: number;
  end: number;
  tone: GanttTone;
  expected?: boolean;
  ongoing?: boolean;
}

export interface GanttDot {
  label: string;
  year: number;
  stopId: string;
  tone: GanttTone;
}

export interface GanttLane {
  id: string;
  label: string;
  icon: "book" | "briefcase" | "spark" | "plane";
  bars: GanttBar[];
  dots: GanttDot[];
}

export const ganttLanes: GanttLane[] = [
  {
    id: "education",
    label: "Education",
    icon: "book",
    bars: [
      { label: "Pioneer JC", start: 2016, end: 2018, tone: "blue" },
      { label: "SUTD · STEP", start: 2021, end: 2022, tone: "blue" },
      { label: "UTwente · BIT", start: 2024, end: 2027, tone: "blue", expected: true },
    ],
    dots: [],
  },
  {
    id: "work",
    label: "Work",
    icon: "briefcase",
    bars: [
      { label: "Quality Builds", start: 2021, end: 2026.92, tone: "gold", ongoing: true },
    ],
    dots: [],
  },
  {
    id: "projects",
    label: "Projects",
    icon: "spark",
    bars: [
      { label: "Games & side projects", start: 2022, end: 2026.92, tone: "clay", ongoing: true },
    ],
    dots: [
      { label: "Global Game Jam", year: 2022.05, stopId: "global-game-jam", tone: "clay" },
      { label: "Best website", year: 2026.28, stopId: "website-award", tone: "gold" },
    ],
  },
  {
    id: "travel",
    label: "Travel",
    icon: "plane",
    bars: [],
    dots: [
      { label: "Thailand", year: 2021.62, stopId: "fact-thailand", tone: "clay" },
      { label: "Vietnam", year: 2023.05, stopId: "vietnam", tone: "clay" },
      { label: "India", year: 2023.38, stopId: "manali", tone: "clay" },
      { label: "Indonesia", year: 2023.55, stopId: "indonesia", tone: "clay" },
      { label: "Europe", year: 2024.3, stopId: "europe", tone: "clay" },
    ],
  },
];

export const interests = [
  {
    title: "Tactical games",
    body: "MOBAs, RTS, RPGs and board games. Reached Immortal in Dota 2, which tells you where some evenings went.",
    icon: "gamepad",
  },
  {
    title: "Space",
    body: "Interested in the final frontier — especially self-sustaining habitats on the Moon and Mars.",
    icon: "rocket",
  },
  {
    title: "Nature",
    body: "Happier outdoors. Interested in renewable energy and keeping the good bits of the planet intact.",
    icon: "leaf",
  },
  {
    title: "Cooking",
    body: "A new recipe most weeks. The kitchen is always expanding; the successes are slowly outnumbering the experiments.",
    icon: "pot",
  },
];

export const skills = [
  {
    label: "Build & backend",
    items: ["Java", "Tomcat", "Postgres", "HTML / CSS / JS", "Vue.js", "Python", "PowerShell"],
  },
  {
    label: "Business & ops",
    items: [
      "Sourcing",
      "Negotiation",
      "Accounting",
      "Retail logistics",
      "SEO",
      "Graphic design",
      "Customer service",
    ],
  },
  {
    label: "Tinkering",
    items: ["Unity", "Godot", "Pixel art", "PC building & repair", "Power Query", "Web scraping"],
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Chinese", level: "Fluent" },
  { name: "Dutch", level: "A1" },
];

export const cv = {
  summary:
    "Business Information Technology student at the University of Twente (GPA 8.0) and founder of Quality Builds, a Singapore-based ecommerce business. Background across backend development, retail operations and entrepreneurship. Expected to graduate late 2027.",
  education: [
    {
      institution: "University of Twente",
      degree: "BSc Business Information Technology",
      location: "Enschede, Netherlands",
      dates: "Sep 2024 — late 2027 (expected)",
      details: [
        "Current GPA 8.0. Hybrid computer science and business management degree.",
        "Fourth-module website project received the Best Student Website Project Award; named most impactful team member.",
      ],
    },
    {
      institution: "Singapore University of Technology and Design (SUTD)",
      degree: "STEP programme — entrepreneurship-tied master's",
      location: "Singapore",
      dates: "Sep 2021 — Sep 2022",
      details: ["Completed one year in a competitive programme; left to study overseas."],
    },
    {
      institution: "Pioneer Junior College",
      degree: "Pre-university education",
      location: "Singapore",
      dates: "2016 — 2018",
      details: ["Graduated 2018."],
    },
  ],
  experience: [
    {
      title: "Founder & Operator",
      organisation: "Quality Builds",
      location: "Singapore",
      dates: "Apr 2021 — present",
      details: [
        "Run a sole-proprietorship ecommerce business selling mechanical keyboards and peripherals on Shopee Singapore.",
        "Handle sourcing and supplier negotiation, pricing, listings, graphic design, SEO, customer service and accounting; fulfilment is handled by a third-party logistics provider.",
        "Flagship listing has 3k+ sales and the store maintains a 4.9-star rating. Official dealer for Keychron and Akko.",
        "The business covers international tuition fees and has been running for five years.",
      ],
    },
  ],
  projects: [
    {
      title: "Best Student Website Project",
      context: "University of Twente · four-person course project",
      dates: "2026",
      details: [
        "Built the Java + Postgres backend for a full-stack web application; worked with Tomcat and a Vue.js frontend.",
        "Awarded best student website project in the module and named the most impactful member of the team.",
      ],
    },
    {
      title: "National Coding Championships",
      context: "NUS School of Computing · Singapore",
      dates: "2018",
      details: [
        "First team placing at the local event and finalist at the national finals.",
        "Built a Python-based fighting AI for a competitive programming challenge.",
      ],
    },
    {
      title: "Global Game Jam",
      context: "Singapore",
      dates: "2022",
      details: ["Designed and built a 1v1 snowball game with a small team in Unity."],
    },
  ],
  awards: [
    {
      title: "Best Student Website Project Award",
      issuer: "University of Twente",
      year: "2026",
    },
    {
      title: "Entrepreneurial Experience Edubadge",
      issuer: "University of Twente",
      year: "2026",
    },
    {
      title: "National Coding Championships — 1st team placing, local event",
      issuer: "NUS School of Computing",
      year: "2018",
    },
    {
      title: "Singapore Mathematical Olympiad — Honourable Mention",
      issuer: "Singapore Mathematical Society",
      year: "2018",
    },
  ],
  skills: [
    {
      label: "Ecommerce & operations",
      text: "Sourcing, supplier negotiation, pricing, accounting, retail logistics, SEO, graphic design, customer service.",
    },
    {
      label: "Development",
      text: "Java, Tomcat, Postgres, HTML, CSS, JavaScript, Vue.js, Python, PowerShell.",
    },
    {
      label: "Tools & tinkering",
      text: "Unity, Godot, Excel Power Query, web scraping, automation scripts, PC building and repair.",
    },
  ],
  languages: "English — fluent · Chinese — fluent · Dutch — A1",
  interests:
    "Tactical games and game development · space exploration · nature and renewable energy · cooking",
};
