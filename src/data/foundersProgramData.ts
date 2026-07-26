export const foundersCapabilities = [
  'Website Design & Development',
  'Mobile Applications',
  'AI & Automation',
  'Backend Infrastructure',
  'Cloud Deployment',
  'Product Maintenance',
  'Security & Scaling',
  'Technical Hiring Assistance',
  'Long-Term Product Roadmap',
] as const;

export const partnershipModels = [
  {
    id: 'project',
    option: 'Option 1',
    title: 'Project Based',
    highlight: false,
    description:
      'A clear scope, fair pricing, and a team that stays close until launch. Ideal for businesses that already know what they need.',
    points: [
      'Fixed or milestone-based fees',
      'Clear deliverables and timelines',
      'You own everything we build',
    ],
  },
  {
    id: 'startup-partner',
    option: 'Option 2',
    title: 'Startup Partner',
    highlight: true,
    description:
      'Built for early-stage founders who want a reliable tech team beside them — without burning cash on a full hire.',
    points: [
      'Reduced development fee',
      'Flexible equity options where it fits',
      'Revenue sharing when it makes sense',
      'A team that sticks around as you grow',
    ],
  },
  {
    id: 'fractional-cto',
    option: 'Option 3',
    title: 'Fractional CTO & Technical Team',
    highlight: false,
    description:
      "Need technical leadership without a full-time CTO? We'll help plan, build, and guide decisions like we're part of your team.",
    points: [
      'Product planning & architecture',
      'Calm, clear technology decisions',
      'Team & vendor management',
      'Development & ongoing care',
    ],
  },
] as const;

export const foundersProcessSteps = [
  {
    step: '01',
    title: 'Tell us your idea',
    desc: 'We listen first — your vision, goals, and what success looks like.',
  },
  {
    step: '02',
    title: 'We build your MVP',
    desc: 'Steady progress with regular updates, so you always know where things stand.',
  },
  {
    step: '03',
    title: 'Launch',
    desc: 'We go live together and help you learn from real users.',
  },
  {
    step: '04',
    title: 'Grow',
    desc: 'Improvements, scaling, and new features — at a pace that feels right.',
  },
  {
    step: '05',
    title: 'Stay with you',
    desc: 'We keep supporting your product as your startup grows.',
  },
] as const;

export const hireInsteadRoles = [
  'Frontend Developer',
  'Backend Developer',
  'DevOps Engineer',
  'UI/UX Designer',
  'Technical Lead',
  'CTO',
] as const;

export const partnershipIncludes = [
  'A dedicated technical team',
  'Product development',
  'Website & backend',
  'Ongoing maintenance',
  'Priority support',
  'Technical consulting',
  'Flexible commercial structure',
] as const;

export const FOUNDERS_PHONE = '9148067111';
export const FOUNDERS_PHONE_E164 = '+919148067111';
export const FOUNDERS_WHATSAPP_NUMBER = '919148067111';

export const FOUNDERS_DISCLAIMER =
  "For selected early-stage startups with strong potential, we're open to flexible engagement models that may include reduced development fees, equity participation, or revenue-sharing agreements. Every partnership is evaluated carefully and individually — no pressure, just a conversation.";

export const FOUNDERS_WHATSAPP_DISCOVERY =
  "Hi — I'd like to book a discovery call about the Velniq Labs Founders Program.";

export const FOUNDERS_WHATSAPP_PARTNER =
  "Hi — I'd like to connect with your founder about partnering through the Velniq Labs Startup Partnership Program.";

export function getFoundersWhatsAppUrl(
  message: string = FOUNDERS_WHATSAPP_PARTNER
): string {
  return `https://wa.me/${FOUNDERS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getFoundersCallUrl(): string {
  return `tel:${FOUNDERS_PHONE_E164}`;
}
