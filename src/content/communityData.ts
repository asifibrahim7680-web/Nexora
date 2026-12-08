export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface ImpactPillar {
  id: string;
  title: string;
  description: string;
  accent: 'purple' | 'blue' | 'orange';
}

export type ActivityIconName =
  | 'code'
  | 'mic'
  | 'cpu'
  | 'terminal'
  | 'trophy'
  | 'compass'
  | 'award'
  | 'users'
  | 'git-branch'
  | 'lightbulb';

export interface ActivityItem {
  id: string;
  number: string;
  icon: ActivityIconName;
  title: string;
  description: string;
  benefits: string[];
  format: string;
  accent: 'purple' | 'blue' | 'orange';
}

export type EventCategory =
  | 'Workshops'
  | 'Hackathons'
  | 'Webinars'
  | 'Competitions'
  | 'Community Meetups';

export interface CommunityEvent {
  id: string;
  title: string;
  category: EventCategory;
  timeline: 'Upcoming' | 'Past';
  sampleLabel: string;
  dateLabel: string;
  mode: string;
  summary: string;
  agenda: string[];
  whoCanJoin: string;
  image: string;
  imageAlt: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  accent: 'purple' | 'blue' | 'orange';
}

export interface TeamRoleGroup {
  groupId: string;
  groupTitle: string;
  groupDescription: string;
  members: {
    id: string;
    name: string;
    role: string;
    college: string;
    bio: string;
    imageUrl?: string;
    linkedInUrl?: string;
    githubUrl?: string;
    websiteUrl?: string;
    isFounder?: boolean;
    isPlaceholder: boolean;
  }[];
}

export interface ChapterPlaceholder {
  id: string;
  name: string;
  status: string;
  coordinatorSlot: string;
  focusAreas: string;
}

export interface GalleryItem {
  id: string;
  category:
    | 'Community Events'
    | 'Workshops'
    | 'Hackathons'
    | 'Team Activities'
    | 'Student Meetups';
  title: string;
  caption: string;
  isPlaceholder: boolean;
  image?: string;
  imageAlt: string;
}

export interface SampleTestimonial {
  id: string;
  quote: string;
  authorLabel: string;
  collegeLabel: string;
  note: string;
}

export const COMMUNITY_INFO = {
  name: 'Nexora',
  workingNameNote: 'Student Community',
  founder: 'Aafreen Taj',
  founderRole: 'Founder & Organizer',
  tagline: 'Learn. Lead. Connect. Grow.',
  footerTagline: 'Connecting Students. Creating Opportunities. Building Tomorrow.',
  email: 'hello@nexora.community',
  location: 'Inter-College Student Network · Online & Campus Chapters',
  instagram: 'https://www.instagram.com',
  linkedin: 'https://www.linkedin.com',
  github: 'https://github.com',
};

export const COMMUNITY_IMAGES = {
  hero: '/src/assets/images/aafraverse_hero_students_1796733245171.jpg',
  workshop: '/src/assets/images/aafraverse_workshop_session_1796733244486.jpg',
  hackathon: '/src/assets/images/aafraverse_hackathon_team_1796733246677.jpg',
  meetup: '/src/assets/images/aafraverse_meetup_networking_1796733246626.jpg',
  chapters: '/src/assets/images/aafraverse_chapters_map_1796733245975.jpg',
  emblem: '/src/assets/images/aafraverse_leadership_emblem_1796733246731.jpg',
};

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'activities', label: 'Activities', href: '/activities' },
  { id: 'events', label: 'Events', href: '/events' },
  { id: 'programs', label: 'Programs', href: '/programs' },
  { id: 'chapters', label: 'Chapters', href: '/chapters' },
  { id: 'team', label: 'Team', href: '/team' },
  { id: 'gallery', label: 'Gallery', href: '/gallery' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const IMPACT_PILLARS: ImpactPillar[] = [
  {
    id: 'cross-college',
    title: 'Cross-College Connections',
    description:
      'Bringing together students from diverse campuses, branches, and academic backgrounds into one collaborative peer network.',
    accent: 'purple',
  },
  {
    id: 'practical-skills',
    title: 'Learning Beyond Classrooms',
    description:
      'Hands-on workshops, collaborative builds, and peer mentoring focused on real-world skills rather than rote theory.',
    accent: 'blue',
  },
  {
    id: 'student-leadership',
    title: 'Student-Led Leadership',
    description:
      'Giving learners safe spaces to organize events, coordinate chapters, speak publicly, and guide fellow students.',
    accent: 'orange',
  },
  {
    id: 'shared-opportunities',
    title: 'Shared Opportunity Discovery',
    description:
      'Circulating verified internship openings, hackathon announcements, and learning resources openly among members.',
    accent: 'purple',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'technical-workshops',
    number: '01',
    icon: 'code',
    title: 'Technical Workshops',
    description:
      'Interactive, beginner-friendly and intermediate sessions covering web development, version control, UI tooling, cloud basics, and core programming.',
    benefits: [
      'Hands-on coding practice with peer guidance',
      'Clear step-by-step takeaways beyond textbook syllabi',
      'Direct Q&A with student mentors and peers',
    ],
    format: 'Interactive Live & Campus Sessions',
    accent: 'purple',
  },
  {
    id: 'non-technical-workshops',
    number: '02',
    icon: 'mic',
    title: 'Non-Technical Workshops',
    description:
      'Practical sessions on communication, public speaking, resume structuring, teamwork, and personal productivity for well-rounded student growth.',
    benefits: [
      'Build confidence presenting ideas in front of peers',
      'Strengthen written and verbal communication',
      'Prepare thoughtfully for interviews and group discussions',
    ],
    format: 'Interactive Skill Circles',
    accent: 'orange',
  },
  {
    id: 'hackathons',
    number: '03',
    icon: 'cpu',
    title: 'Hackathons',
    description:
      'Collaborative multi-hour build sprints where student teams brainstorm practical solutions to real campus and community problem statements.',
    benefits: [
      'Experience rapid teamwork from ideation to prototype',
      'Meet teammates from different colleges and disciplines',
      'Present working demos and gather constructive feedback',
    ],
    format: 'Team Build Sprints',
    accent: 'blue',
  },
  {
    id: 'codeathons',
    number: '04',
    icon: 'terminal',
    title: 'Codeathons',
    description:
      'Focused coding marathons designed to sharpen problem-solving endurance, clean implementation, and collaborative debugging habits.',
    benefits: [
      'Practice structured algorithmic and implementation thinking',
      'Learn debugging workflows alongside peers',
      'Track personal coding progress over time',
    ],
    format: 'Focused Coding Sessions',
    accent: 'purple',
  },
  {
    id: 'coding-competitions',
    number: '05',
    icon: 'trophy',
    title: 'Coding Competitions',
    description:
      'Friendly, structured programming contests that encourage logical reasoning, speed, and algorithmic clarity across skill levels.',
    benefits: [
      'Benchmark problem-solving skills in a supportive setting',
      'Prepare for technical campus placement rounds',
      'Review editorial solutions together after each round',
    ],
    format: 'Timed Problem-Solving Contests',
    accent: 'orange',
  },
  {
    id: 'career-guidance',
    number: '06',
    icon: 'compass',
    title: 'Career Guidance Sessions',
    description:
      'Open discussions and guidance talks exploring academic paths, internship preparation, portfolio building, and industry expectations.',
    benefits: [
      'Clarify career pathways early in college life',
      'Learn how to document projects and learning journeys',
      'Discover credible resources and application timelines',
    ],
    format: 'Panel Talks & Open Q&A',
    accent: 'blue',
  },
  {
    id: 'leadership-programs',
    number: '07',
    icon: 'award',
    title: 'Leadership Programs',
    description:
      'Structured opportunities for students to organize sessions, manage chapter logistics, moderate discussions, and mentor newcomers.',
    benefits: [
      'Gain real event planning and coordination experience',
      'Practice empathetic leadership and team communication',
      'Grow into Campus Ambassador or Coordinator roles',
    ],
    format: 'Peer Leadership Tracks',
    accent: 'purple',
  },
  {
    id: 'networking-events',
    number: '08',
    icon: 'users',
    title: 'Student Networking Events',
    description:
      'Welcoming peer-to-peer mixers and inter-college meetups where students exchange ideas, discover study partners, and form friendships.',
    benefits: [
      'Break out of single-campus silos',
      'Connect with motivated learners across disciplines',
      'Build lasting peer and professional relationships',
    ],
    format: 'Virtual & Campus Meetups',
    accent: 'orange',
  },
  {
    id: 'project-collaboration',
    number: '09',
    icon: 'git-branch',
    title: 'Project Collaboration',
    description:
      'Team-based project groups pairing developers, designers, and writers to ship open-source tools, campus utilities, and portfolio projects.',
    benefits: [
      'Learn real-world Git workflows and team coordination',
      'Pair technical builders with UI/UX and content peers',
      'Build tangible projects to showcase in portfolios',
    ],
    format: 'Cross-Disciplinary Project Teams',
    accent: 'blue',
  },
  {
    id: 'innovation-challenges',
    number: '10',
    icon: 'lightbulb',
    title: 'Innovation Challenges',
    description:
      'Theme-based ideation challenges inviting students to propose creative, sustainable solutions for education, campus life, and society.',
    benefits: [
      'Develop structured problem-framing and pitching skills',
      'Receive peer feedback on feasibility and impact',
      'Turn early concepts into actionable student prototypes',
    ],
    format: 'Ideation & Pitch Showcases',
    accent: 'purple',
  },
];

export const SAMPLE_EVENTS: CommunityEvent[] = [
  {
    id: 'sample-git-github-workshop',
    title: 'Sample Event: Intro to Git, GitHub & Collaborative Projects',
    category: 'Workshops',
    timeline: 'Upcoming',
    sampleLabel: 'Sample Event Placeholder',
    dateLabel: 'Date To Be Announced (Sample Schedule)',
    mode: 'Online Community Session',
    summary:
      'A sample beginner-friendly technical workshop demonstrating how Nexora introduces version control, pull requests, and team project collaboration.',
    agenda: [
      'Welcome and overview of Nexora project groups',
      'Hands-on walkthrough: repositories, branches, and pull requests',
      'Live Q&A and study-group matching',
    ],
    whoCanJoin: 'Open to college students across all years and branches.',
    image: COMMUNITY_IMAGES.workshop,
    imageAlt: 'University students collaborating around a laptop in a workshop room',
  },
  {
    id: 'sample-intercollege-hackathon',
    title: 'Sample Event: Nexora Campus Build Sprint',
    category: 'Hackathons',
    timeline: 'Upcoming',
    sampleLabel: 'Sample Event Placeholder',
    dateLabel: 'Date To Be Announced (Sample Schedule)',
    mode: 'Hybrid · Inter-College Teams',
    summary:
      'An illustrative hackathon format where mixed-college teams collaborate over a weekend to prototype practical solutions for student life and community challenges.',
    agenda: [
      'Team formation mixer across colleges',
      'Guided mentor check-ins and prototype building',
      'Community showcase and constructive peer feedback',
    ],
    whoCanJoin: 'Students interested in coding, design, ideation, or presenting.',
    image: COMMUNITY_IMAGES.hackathon,
    imageAlt: 'Student teams brainstorming with laptops and sticky notes at a hackathon',
  },
  {
    id: 'sample-career-webinar',
    title: 'Sample Event: Navigating Internships & Building a Student Portfolio',
    category: 'Webinars',
    timeline: 'Upcoming',
    sampleLabel: 'Sample Event Placeholder',
    dateLabel: 'Date To Be Announced (Sample Schedule)',
    mode: 'Live Interactive Webinar',
    summary:
      'A sample career guidance webinar outlining practical ways students can document coursework, community projects, and skills when applying for internships.',
    agenda: [
      'Understanding internship application timelines',
      'Structuring clear resumes and GitHub/design portfolios',
      'Open student Q&A session',
    ],
    whoCanJoin: 'First-year through final-year students exploring opportunities.',
    image: COMMUNITY_IMAGES.meetup,
    imageAlt: 'Students discussing notes and career plans at a campus meetup',
  },
  {
    id: 'sample-coding-contest',
    title: 'Sample Event: Foundations Coding Challenge',
    category: 'Competitions',
    timeline: 'Upcoming',
    sampleLabel: 'Sample Event Placeholder',
    dateLabel: 'Date To Be Announced (Sample Schedule)',
    mode: 'Online Coding Contest',
    summary:
      'An example coding competition structured for students practicing core logic, data structures, and clean problem solving.',
    agenda: [
      '90-minute problem-solving round across progressive difficulty tiers',
      'Post-contest walkthrough of approaches with student coordinators',
    ],
    whoCanJoin: 'Students practicing programming fundamentals.',
    image: COMMUNITY_IMAGES.workshop,
    imageAlt: 'Students reviewing code together on a laptop',
  },
  {
    id: 'sample-community-meetup',
    title: 'Sample Past Event: Student Welcome & Inter-College Mixer',
    category: 'Community Meetups',
    timeline: 'Past',
    sampleLabel: 'Sample Past Event Placeholder',
    dateLabel: 'Sample Archive Entry',
    mode: 'Community Meetup',
    summary:
      'An example format for Nexora community welcome sessions where students from different campuses introduce themselves and share learning goals.',
    agenda: [
      'Community introduction by Organizer Aafreen Taj',
      'Peer breakout circles by interest area',
      'Sharing upcoming learning tracks and volunteer roles',
    ],
    whoCanJoin: 'All Nexora student members.',
    image: COMMUNITY_IMAGES.meetup,
    imageAlt: 'Students talking and smiling together at a community meetup',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'campus-ambassador',
    title: 'Campus Ambassador Program',
    categoryLabel: 'Campus Representation',
    description:
      'Student representatives who introduce Nexora within their colleges, share upcoming events, and gather student feedback.',
    eligibility: [
      'Enrolled college or university student from any stream',
      'Enthusiastic about student networking and peer support',
      'Consistent communicator willing to coordinate campus outreach',
    ],
    benefits: [
      'Hands-on community building and outreach experience',
      'Direct collaboration with the Nexora organizing team',
      'Opportunity to initiate a local College Chapter',
    ],
    accent: 'purple',
  },
  {
    id: 'student-volunteer',
    title: 'Student Volunteer Program',
    categoryLabel: 'Event & Community Support',
    description:
      'Support workshops, webinars, hackathons, and community communications while learning how student initiatives run behind the scenes.',
    eligibility: [
      'Open to students eager to contribute time and creativity',
      'No prior organizing experience required',
    ],
    benefits: [
      'Practical teamwork in event hosting, design, content, or tech ops',
      'Mentorship from peer coordinators',
      'Pathway into Core Team and Coordinator roles',
    ],
    accent: 'blue',
  },
  {
    id: 'community-leadership',
    title: 'Community Leadership Program',
    categoryLabel: 'Leadership Development',
    description:
      'A structured pathway for active contributors to step up as event hosts, study-group facilitators, and chapter coordinators.',
    eligibility: [
      'Active participation in Nexora sessions or volunteer tracks',
      'Commitment to inclusive, respectful peer leadership',
    ],
    benefits: [
      'Real experience leading student teams and agendas',
      'Public speaking and conflict-resolution practice',
      'Peer recognition within the community network',
    ],
    accent: 'orange',
  },
  {
    id: 'internship-information',
    title: 'Internship Information Hub',
    categoryLabel: 'Opportunity Discovery',
    description:
      'Curated sharing of publicly available internship openings, application deadlines, and preparation tips—without making unverified placement promises.',
    eligibility: ['Open to all Nexora student members'],
    benefits: [
      'Timely awareness of external internship cycles and fellowships',
      'Peer resume reviews and mock interview practice circles',
      'Clear guidance on crafting authentic project portfolios',
    ],
    accent: 'purple',
  },
  {
    id: 'mentorship-opportunities',
    title: 'Mentorship Opportunities',
    categoryLabel: 'Peer & Senior Guidance',
    description:
      'Peer-to-peer study pairings and structured guidance sessions connecting newer students with experienced student builders and invited speakers.',
    eligibility: [
      'Open to mentees seeking direction and senior students willing to guide',
    ],
    benefits: [
      'Honest advice on coursework, projects, and skill roadmaps',
      'Accountability partners for coding and design practice',
      'Supportive environment to ask questions freely',
    ],
    accent: 'blue',
  },
  {
    id: 'skill-development',
    title: 'Skill Development Programs',
    categoryLabel: 'Guided Learning Tracks',
    description:
      'Multi-week collaborative learning cohorts focused on web foundations, UI/UX principles, problem solving, and soft skills.',
    eligibility: [
      'Open to beginners and intermediate student learners',
      'Willingness to complete practical mini-exercises with peers',
    ],
    benefits: [
      'Structured pacing alongside a peer cohort',
      'Practical mini-projects instead of passive watching',
      'Balanced growth across technical and communication skills',
    ],
    accent: 'orange',
  },
];

export const TEAM_GROUPS: TeamRoleGroup[] = [
  {
    groupId: 'founder',
    groupTitle: 'Founder',
    groupDescription:
      'The student initiative behind Nexora, focused on building an open, welcoming platform for student connection and growth.',
    members: [
      {
        id: 'aafreen-taj',
        name: 'Aafreen Taj',
        role: 'Founder',
        college: 'Nexora Student Community',
        linkedInUrl: 'https://www.linkedin.com/in/aafreen-taj-n-322a5a380',
        bio: 'Founded Nexora to create an inclusive inter-college space where students can connect beyond campus boundaries, develop practical technical and leadership skills, collaborate on meaningful projects, and support one another’s growth.',
        isFounder: true,
        isPlaceholder: false,
      },
    ],
  },
  {
    groupId: 'core-team',
    groupTitle: 'Core Team',
    groupDescription:
      'Core team members guiding community strategy, events, and technical initiatives.',
    members: [
      {
        id: 'thwaha-shuhaib',
        name: 'Thwaha Shuhaib',
        role: 'Co-founder',
        college: 'Nexora Student Community',
        imageUrl: '/assets/uploads/thwaha.jpg',
        linkedInUrl: 'https://www.linkedin.com/in/thwaha-shuhaib',
        githubUrl: 'https://github.com/infinity0308',
        websiteUrl: 'https://thaha.in',
        bio: 'Co-founder of Nexora, driving community strategy, technical initiatives, and platform development.',
        isPlaceholder: false,
      },
      {
        id: 'asif-ibrahim',
        name: 'Asif Ibrahim',
        role: 'Co-founder',
        college: 'Nexora Student Community',
        imageUrl: '/assets/uploads/asif.jpg',
        linkedInUrl: 'https://www.linkedin.com/in/aasif-ibrahim-135b9b371',
        bio: 'Co-founder of Nexora, driving community strategy, technical initiatives, and platform development.',
        isPlaceholder: false,
      },
    ],
  },
  {
    groupId: 'coordinators',
    groupTitle: 'Student Coordinators',
    groupDescription:
      'Editable placeholder profiles for coordinators organizing workshops, coding sessions, and design circles.',
    members: [
      {
        id: 'coord-placeholder-1',
        name: '[Coordinator — Name Placeholder]',
        role: '[Workshop & Learning Coordinator]',
        college: '[College / University Placeholder]',
        bio: 'Editable profile placeholder for a student coordinator facilitating hands-on technical and communication workshops.',
        isPlaceholder: true,
      },
      {
        id: 'coord-placeholder-2',
        name: '[Coordinator — Name Placeholder]',
        role: '[Design & Community Coordinator]',
        college: '[College / University Placeholder]',
        bio: 'Editable profile placeholder for a student coordinator curating event graphics, community posts, and student meetups.',
        isPlaceholder: true,
      },
    ],
  },
  {
    groupId: 'ambassadors-volunteers',
    groupTitle: 'Campus Ambassadors & Volunteers',
    groupDescription:
      'Editable placeholder profiles representing college ambassadors and active student volunteers across campuses.',
    members: [
      {
        id: 'ambassador-placeholder-1',
        name: '[Campus Ambassador — Name Placeholder]',
        role: '[Campus Ambassador]',
        college: '[Partner College Placeholder]',
        bio: 'Editable profile placeholder for a Campus Ambassador connecting students at their college with Nexora activities.',
        isPlaceholder: true,
      },
      {
        id: 'volunteer-placeholder-1',
        name: '[Student Volunteer — Name Placeholder]',
        role: '[Community Volunteer]',
        college: '[College / University Placeholder]',
        bio: 'Editable profile placeholder for a student volunteer supporting event moderation, notes, and peer welcome sessions.',
        isPlaceholder: true,
      },
    ],
  },
];

export const CHAPTER_PLACEHOLDERS: ChapterPlaceholder[] = [
  {
    id: 'chapter-slot-1',
    name: '[College Chapter Slot 01 — Campus Name Placeholder]',
    status: 'Open for Chapter Formation',
    coordinatorSlot: '[Chapter Coordinator — Student Lead Placeholder]',
    focusAreas: 'Technical Workshops · Study Circles · Hackathon Teams',
  },
  {
    id: 'chapter-slot-2',
    name: '[College Chapter Slot 02 — Campus Name Placeholder]',
    status: 'Open for Chapter Formation',
    coordinatorSlot: '[Chapter Coordinator — Student Lead Placeholder]',
    focusAreas: 'Communication Skills · Project Collaboration · Meetups',
  },
  {
    id: 'chapter-slot-3',
    name: '[College Chapter Slot 03 — Campus Name Placeholder]',
    status: 'Open for Chapter Formation',
    coordinatorSlot: '[Chapter Coordinator — Student Lead Placeholder]',
    focusAreas: 'Codeathons · Career Guidance · Peer Mentoring',
  },
];

export const MEMBERSHIP_BENEFITS: string[] = [
  'Meet like-minded students across different colleges and disciplines.',
  'Participate in technical and non-technical workshops, hackathons, and meetups.',
  'Improve communication, teamwork, and public speaking skills.',
  'Develop leadership experience by volunteering or coordinating initiatives.',
  'Learn new technologies through hands-on, peer-supported sessions.',
  'Collaborate on real student projects to strengthen your practical portfolio.',
  'Discover shared internship resources, competitions, and learning opportunities.',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-workshop',
    category: 'Workshops',
    title: 'Sample Photo Slot: Hands-On Student Workshop',
    caption: 'Replaceable placeholder visual — swap with real Nexora workshop photographs.',
    isPlaceholder: true,
    image: COMMUNITY_IMAGES.workshop,
    imageAlt: 'University students working together on laptops during a workshop',
  },
  {
    id: 'gal-hackathon',
    category: 'Hackathons',
    title: 'Sample Photo Slot: Collaborative Hackathon Sprint',
    caption: 'Replaceable placeholder visual — swap with real Nexora hackathon moments.',
    isPlaceholder: true,
    image: COMMUNITY_IMAGES.hackathon,
    imageAlt: 'Student hackathon team collaborating around laptops and sticky notes',
  },
  {
    id: 'gal-meetup',
    category: 'Student Meetups',
    title: 'Sample Photo Slot: Inter-College Student Meetup',
    caption: 'Replaceable placeholder visual — swap with real student meetup snapshots.',
    isPlaceholder: true,
    image: COMMUNITY_IMAGES.meetup,
    imageAlt: 'Students networking and chatting together at a campus meetup',
  },
  {
    id: 'gal-events-placeholder',
    category: 'Community Events',
    title: 'Photo Placeholder: Community Kickoff & Orientation',
    caption: 'Reserved gallery frame for upcoming Nexora community orientation photographs.',
    isPlaceholder: true,
    imageAlt: 'Reserved gallery frame for Nexora community events',
  },
  {
    id: 'gal-team-placeholder',
    category: 'Team Activities',
    title: 'Photo Placeholder: Organizers & Coordinators Planning Session',
    caption: 'Reserved gallery frame for behind-the-scenes student coordinator activities.',
    isPlaceholder: true,
    imageAlt: 'Reserved gallery frame for Nexora team activities',
  },
  {
    id: 'gal-chapters-placeholder',
    category: 'Community Events',
    title: 'Photo Placeholder: Inter-College Chapter Showcase',
    caption: 'Reserved gallery frame for student chapter collaborations and project demos.',
    isPlaceholder: true,
    image: COMMUNITY_IMAGES.chapters,
    imageAlt: 'Illustration of interconnected college campus chapters',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'test-placeholder-1',
    quote:
      '[Sample Member Quote Placeholder] — Joining an inter-college student community helps learners find teammates, practice speaking confidently, and build projects beyond classroom assignments.',
    authorLabel: '[Student Member — Name Placeholder]',
    collegeLabel: '[College / University Placeholder]',
    note: 'Sample placeholder slot — replace with verified member feedback.',
  },
  {
    id: 'test-placeholder-2',
    quote:
      '[Sample Member Quote Placeholder] — Participating in peer-led workshops and student coordination builds practical teamwork habits and lasting campus friendships.',
    authorLabel: '[Student Coordinator — Name Placeholder]',
    collegeLabel: '[College / University Placeholder]',
    note: 'Sample placeholder slot — replace with verified member feedback.',
  },
];
