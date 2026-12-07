/**
 * All site content lives here. Edit this file to update the portfolio —
 * both designs (Console at `/` and Editorial at `/editorial`) read from it.
 */

import { careerStart, yearsSince } from '../utils/years';

export interface Role {
  title: string;
  period: string;
  note?: string;
}

export interface Experience {
  company: string;
  location?: string;
  period: string;
  roles: Role[];
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Project {
  title: string;
  org: string;
  period: string;
  summary: string;
  highlights?: string[];
  stack: string[];
  url?: string;
  featured?: boolean;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface PageSeo {
  title: string;
  description: string;
  image: string;
}

/** Computed at build time; YearsText and Base.astro refresh it in the browser so it never goes stale. */
export const yearsOfExperience = yearsSince(careerStart);

export const profile = {
  name: 'Ravi Shankar Dubey',
  shortName: 'Ravi',
  initials: 'RSD',
  handle: 'rsdubey',
  role: 'Senior Full-Stack Engineer',
  location: 'Bengaluru, India',
  headline: 'I build calm, well-architected interfaces for complex cloud products.',
  intro: `Senior Full-Stack Engineer with ${yearsOfExperience} years of experience building browser-based enterprise software, from on-prem infrastructure management UIs (vCenter, VMware Cloud Foundation) to cloud SaaS (VMware Cloud), in TypeScript, Angular and Node.js. Most recently at VMware by Broadcom, owning product UI, test infrastructure and developer tooling. Open to relocation.`,
  /** Shown in the Console profile card. */
  team: 'VMware by Broadcom (until Dec 2026)',
  city: 'Bengaluru',

  about: [
    'I’m a full-stack engineer who leans front-end and likes turning complex enterprise workflows into simple, fast interfaces, and building the tooling that keeps teams shipping.',
    'At VMware by Broadcom I built UIs across VMware Cloud Foundation, vCenter and VMware Cloud: I cut the Sizer app’s load time from 8s to 2s, helped redesign the configuration drift experience in VCF Operations, built the dual-stack IPv4/IPv6 UI flows in SDDC Manager, and led our move to Playwright and a central CI test platform. I also built developer tools that cut the hands-on effort of weekly security fixes from a full day to under an hour.',
    'Before that I was Head of Engineering at Perceived, an immersive-tech startup, where I designed the architecture, APIs and AWS infrastructure behind Perceiv.io and METAcademy, and grew METAcademy from 1K to 10K users across web and Android.',
  ],

  facts: [
    { label: 'Based in', value: 'Bengaluru, India' },
    { label: 'Experience', value: `${yearsOfExperience} years (since 2017)` },
    { label: 'Relocation', value: 'Open to relocation' },
    { label: 'Education', value: 'B.Tech CSE, GLA University' },
    { label: 'Languages', value: 'English, Hindi' },
  ],

  interests: ['Reading', 'Traveling', 'Immersive tech', 'Entrepreneurship'],

  contact: {
    email: 'ravishankar.rsd@gmail.com',
    linkedin: 'https://www.linkedin.com/in/rsdubey',
    github: 'https://github.com/ravishankardubey',
    pitch: 'I’m open to senior full-stack, front-end and back-end roles, in India or abroad (open to relocation). Let’s talk.',
  },

  experience: [
    {
      company: 'VMware by Broadcom',
      location: 'Bengaluru',
      period: 'Sep 2022 — Dec 2026',
      roles: [
        {
          title: 'R&D Engineer Software 3',
          period: 'Sep 2022 — Dec 2026',
          note: 'Joined as Member of Technical Staff II; promoted to MTS III (2023). Title changed to R&D Engineer Software 3 when Broadcom aligned titles after the acquisition.',
        },
      ],
      summary: 'Built product UIs, test infrastructure and developer tooling across VMware Cloud Foundation, vCenter and VMware Cloud.',
      highlights: [
        'VMware Cloud Sizer: owned the UI of VMware’s public tool for sizing cloud deployments (AWS, Azure, Google Cloud, Equinix). Split the single-module Angular app into modules and removed cyclic service dependencies while keeping RxJS, cutting load time from 8s to 2s.',
        'Configuration drift (VCF Operations): loaned for 6 months to the team behind VMware’s infrastructure monitoring and compliance product. Helped redesign the configuration drift workflow and built the analytics framework showing aligned vs drifted configurations at datacenter, inventory-group and host level.',
        'Dual-stack networking (SDDC Manager): built the IPv4/IPv6 dual-stack UI flows (network pools, workload domains, IPv4-to-dual-stack conversion), giving brownfield customers a simple upgrade path.',
        'Framework modernization: led the upgrade of two vCenter Angular apps to Angular 21, Clarity 18 and Node 24 under an org-wide mandate to run on the latest supported versions.',
        'E2E automation: sole author of the Playwright suite for the vCenter appliance UI; cut the pipeline run from ~2 hours on Cypress to ~1h 12m (-40%) for the same tests.',
        'CI test infrastructure: designed and led the move of our team’s Jenkins E2E pipelines to a central CI test platform, replacing hours-long, manually triaged runs with automated retry and triage.',
        'Developer tooling: built a TypeScript CLI that catches CVEs and dependency drift before merge (without waiting for a 1+ day build-scan-report cycle), and a pipeline that cut the hands-on effort of weekly Node.js security fixes from a full day to under an hour.',
        'Leadership: design lead for the CI migration and compliance CLI; design reviewer for several vCenter and VCF features; mentored 2 engineers; regularly demoed features to stakeholders.',
      ],
      stack: ['Angular', 'TypeScript', 'RxJS', 'Clarity', 'Node.js', 'Playwright', 'Jenkins'],
    },
    {
      company: 'Perceived',
      period: 'Jun 2021 — Sep 2022',
      roles: [{ title: 'Head of Engineering', period: 'Jun 2021 — Sep 2022', note: 'Working on the MVP since Dec 2019' }],
      summary: 'Built the engineering foundation of an immersive-tech startup from scratch.',
      highlights: [
        'Led end-to-end development of Perceiv.io, a 3D/AR/VR content creation platform with an Angular front end.',
        'Designed the architecture and built the Node.js/Express REST APIs, auth, MongoDB data services, storage and AWS infrastructure.',
        'Built METAcademy (web + Android), growing users from 1K to 10K.',
        'Led a team of two 3D developers, two interns and a full-time engineer; managed clients and led POCs in VR, simulations and 3D graphing.',
      ],
      stack: ['Angular', 'Node.js', 'Express', 'MongoDB', 'AWS', 'Three.js'],
    },
    {
      company: 'Infrrd',
      period: 'May 2020 — Jun 2021',
      roles: [{ title: 'Software Engineer – UI', period: 'May 2020 — Jun 2021' }],
      summary: 'Front-end engineer across the OCR product team and the real-estate services team.',
      highlights: [
        'Selected by the manager as one of 4 sub-team leads in a 20-person team; led 4 engineers through requirements, estimation, task delegation, code reviews, demos and interviews.',
        'Built Genius Drive (a Google Drive-style module) and enhanced the E-Sign module; contributed to the Intelligent Document Processing (OCR) and HomeGenius (real estate) products.',
      ],
      stack: ['Angular', 'TypeScript'],
    },
    {
      company: 'Mindtree',
      period: 'Nov 2017 — Apr 2020',
      roles: [
        { title: 'Senior Software Engineer', period: 'Jan 2020 — Apr 2020' },
        { title: 'Software Engineer', period: 'Nov 2017 — Jan 2020', note: 'Joined as a Campus Mind; trained on the MEAN stack' },
      ],
      summary: '2.5 years in the airline (TTH) domain building an order-management SaaS application.',
      highlights: [
        'Built order-management SaaS applications for a global air-transport IT client: a JSP-to-Angular migration with an Excel-like grid, a modularized monolithic frontend, and a schema-driven UI generator that delivered multiple products in one pass.',
        'Built Node.js APIs and Karma/Jasmine tests, mentored junior engineers; won the Outstanding Performer Award (2018–19).',
      ],
      stack: ['Angular', 'Node.js', 'Karma', 'Jasmine'],
    },
  ] satisfies Experience[],

  // `featured` projects get the large cards in Editorial's "Selected work"; the rest go under "More work".
  projects: [
    {
      title: 'VMware Cloud Sizer UI',
      org: 'VMware by Broadcom',
      period: '2023 — 2024',
      summary: 'Owned the UI of VMware’s public cloud sizing tool. Split a single-module app into modules and removed cyclic service dependencies, cutting load time from 8s to 2s.',
      stack: ['Angular', 'TypeScript', 'RxJS', 'Nx'],
      featured: true,
    },
    {
      title: 'Configuration drift analytics',
      org: 'VMware by Broadcom (VCF Operations)',
      period: '2024',
      summary: 'Helped redesign the configuration drift workflow and built the analytics framework showing aligned vs drifted configurations at datacenter, inventory-group and host level.',
      stack: ['Angular', 'TypeScript', 'Clarity'],
      featured: true,
    },
    {
      title: 'METAcademy',
      org: 'Perceived',
      period: '2021 — 2022',
      summary: 'Learning platform built from scratch for web and Android, grown from 1K to 10K users.',
      highlights: ['Web + Android apps', '1K → 10K users'],
      stack: ['Angular', 'Node.js', 'MongoDB', 'AWS'],
      featured: true,
    },
    {
      title: 'Playwright E2E migration',
      org: 'VMware by Broadcom',
      period: '2026',
      summary: 'Replaced a flaky Cypress suite for the vCenter appliance UI; same tests run ~40% faster (2h to 1h 12m).',
      stack: ['Playwright', 'TypeScript', 'Jenkins', 'Docker'],
    },
    {
      title: 'Shift-left dependency compliance CLI',
      org: 'VMware by Broadcom',
      period: '2026',
      summary: 'Lets developers catch CVEs, deprecated packages and version drift before merge, without waiting 1+ day for a build-scan-report cycle. Built with Claude Code; 230 tests.',
      stack: ['TypeScript', 'Node.js', 'Vitest', 'Angular (report UI)'],
    },
    {
      title: 'Perceiv.io',
      org: 'Perceived',
      period: '2019 — 2022',
      summary: 'The Perceived portal, built from scratch — architecture, authentication, data services, storage and infrastructure.',
      stack: ['Angular', 'Node.js', 'Express', 'AWS'],
      url: 'https://portal.perceiv.io',
    },
    {
      title: 'Immersive-tech POCs',
      org: 'Perceived',
      period: '2020 — 2022',
      summary: 'Proofs of concept in simulation, 3D graphing, VR journeys, virtual land and media skins.',
      stack: ['Three.js', 'JavaScript'],
    },
    {
      title: 'Airline order-management SaaS',
      org: 'Mindtree',
      period: '2017 — 2020',
      summary: 'Migrated a JSP application to Angular — including an Excel-like data grid — and built Node.js APIs for the airline (TTH) domain.',
      highlights: ['JSP → Angular migration', 'Outstanding Performer 2018–19'],
      stack: ['Angular', 'Node.js', 'Karma', 'Jasmine'],
    },
  ] satisfies Project[],

  skills: [
    { name: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3/Sass', 'Java (working knowledge)'] },
    { name: 'Front end', items: ['Angular', 'RxJS', 'Clarity', 'Angular Material', 'Electron', 'Three.js', 'Ionic/Capacitor', 'React', 'Chart.js', 'PWA'] },
    { name: 'Back end & data', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Mongoose'] },
    { name: 'Testing & quality', items: ['Playwright', 'Cypress', 'Jest', 'Vitest', 'Karma/Jasmine', 'Accessibility (WCAG/ARIA)', 'i18n'] },
    { name: 'Build, CI/CD & cloud', items: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Docker', 'Kubernetes', 'Bazel', 'Nx', 'npm', 'AWS'] },
    { name: 'AI-assisted development', items: ['Claude Code'] },
  ] satisfies SkillGroup[],

  /** Topics for search engines (JSON-LD `knowsAbout`). */
  knowsAbout: ['TypeScript', 'JavaScript', 'Angular', 'RxJS', 'Node.js', 'Express', 'MongoDB', 'Playwright', 'Jenkins', 'Docker', 'AWS', 'Web accessibility'],

  education: [
    { school: 'GLA University', degree: 'B.Tech, Computer Science & Engineering', period: '2013 — 2017', note: 'Founding member, Entrepreneurship Cell' },
    { school: 'Varanasi Public School', degree: 'HSC & SSC (PCM)', period: '2009 — 2013' },
  ],

  recognition: ['Outstanding Performer Award — Mindtree, 2018–19', 'NPAT certification'],

  seo: {
    home: {
      title: 'Ravi Shankar Dubey — Senior Full-Stack Engineer',
      description: `Senior Full-Stack Engineer (Angular, TypeScript, Node.js) in Bengaluru, India. ${yearsOfExperience} years building enterprise web software at VMware by Broadcom and startups. Open to relocation.`,
      image: '/og/console.png',
    },
    editorial: {
      title: 'Ravi Shankar Dubey — Editorial edition',
      description: `A print-inspired cut of Ravi Shankar Dubey’s portfolio. Senior Full-Stack Engineer (Angular, TypeScript, Node.js) in Bengaluru, India, with ${yearsOfExperience} years building enterprise web software. Open to relocation.`,
      image: '/og/editorial.png',
    },
    notFound: {
      title: 'Page not found — Ravi Shankar Dubey',
      description: 'This page doesn’t exist. Head back to the portfolio of Ravi Shankar Dubey.',
      image: '/og/console.png',
    },
  } satisfies Record<string, PageSeo>,
};

export type Profile = typeof profile;
