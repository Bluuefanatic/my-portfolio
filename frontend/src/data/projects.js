// Large colour bands, previewed in place with no outbound link.
// `embedUrl` opens the live page in a frame (the site must allow framing);
// `fullImage` opens a scrollable capture for sites that block framing.
export const featuredProjects = [
    {
        id: 'chicken-republic',
        title: 'Chicken Republic',
        description:
            'Corporate site for the Food Concepts restaurant brands, built from Figma. Editors manage brand stories, investor pages and more through a CMS.',
        tech: 'Next.js, TypeScript, Payload CMS, Playwright',
        embedUrl: 'https://food-concepts-website.vercel.app/chicken-republic',
        image: '/projects/chicken-republic.jpg',
        imageAlt: 'Chicken Republic home page with the headline Good food. Great moments. Every time.',
        tone: 'sun',
    },
    {
        id: 'mecic',
        title: 'MECIC product site',
        description:
            'The public site for MarketEdge’s CRM, rebuilt from a new Figma: landing, pricing, demo booking and a page for each product module, then a responsive and accessibility pass.',
        tech: 'React, TypeScript, design tokens',
        fullImage: '/projects/mecic-full.webp',
        image: '/projects/mecic.jpg',
        imageAlt: 'MECIC landing page with the headline The CRM Built for African Enterprise Growth',
        tone: 'sky',
    },
]

export const moreProjects = [
    {
        id: 'edgevisit',
        title: 'EdgeVisit',
        description:
            'Visitor management. I worked on Fast Lane scheduling, so staff can fast-track a guest while booking the visit.',
    },
    {
        id: 'safehome',
        title: 'SafeHome',
        description:
            'Member management, admin dashboards, profile settings and subscription screens on shared theme tokens.',
    },
    {
        id: 'bitcoin',
        title: 'Bitcoin block analysis',
        description: 'An interactive interface for exploring block data, transaction patterns and generated reports.',
        link: { href: 'https://chain-analysis-black.vercel.app', label: 'Open the live demo' },
    },
    {
        id: 'amber-alert',
        title: 'Amber Alert PRO',
        description: 'A team-built app for reporting missing persons. I worked on its pages, forms and shared components.',
        link: { href: 'https://github.com/Bluuefanatic/Amber-alert_PRO', label: 'View the code' },
    },
]
