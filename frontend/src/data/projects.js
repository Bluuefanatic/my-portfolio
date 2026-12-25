// Large colour bands. `embed: true` lets visitors open the live page in place;
// the site must allow framing (no X-Frame-Options / frame-ancestors block).
export const featuredProjects = [
    {
        id: 'chicken-republic',
        title: 'Chicken Republic',
        description:
            'Corporate site for the Food Concepts restaurant brands, built from Figma. Editors manage brand stories, investor pages and more through a CMS.',
        tech: 'Next.js, TypeScript, Payload CMS, Playwright',
        url: 'https://food-concepts-website.vercel.app/chicken-republic',
        image: '/projects/chicken-republic.jpg',
        imageAlt: 'Chicken Republic home page with the headline Good food. Great moments. Every time.',
        embed: true,
        tone: 'sun',
    },
    {
        id: 'mecic',
        title: 'MECIC product site',
        description:
            'The public site for MarketEdge’s CRM, rebuilt from a new Figma: landing, pricing, demo booking and a page for each product module, then a responsive and accessibility pass.',
        tech: 'React, TypeScript, design tokens',
        url: 'https://market-edge-crm.vercel.app/product',
        image: '/projects/mecic.jpg',
        imageAlt: 'MECIC landing page with the headline The CRM Built for African Enterprise Growth',
        embed: false,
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
