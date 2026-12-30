export interface TocEntry {
  slug?: string
  url?: string
  title: string
  date: string
  description: string
}

export const toc: TocEntry[] = [
  {
    // Japaneseballplayers.com
    url: 'https://japaneseballplayers.com/',
    title: 'JapaneseBallPlayers.com',
    date: 'December 2026',
    description: 'Directory of Japanese baseball players in MLB, with stats and photos. Redesign first published in April 2026.',
  },
  {
    // useActiveStep scrollytelling hook
    url: 'https://daigofuji.github.io/use-active-step-example/',
    title: 'useActiveStep',
    date: 'December 2026',
    description: 'A small React hook for scrollytelling that tracks which story card the reader has scrolled to.',
  },
  {
    title: 'PacificCitizen.org redesign',
    url: 'https://www.pacificcitizen.org/newspaper-archives/',
    date: 'November 2026',
    description: 'Using the power of OCR and LLM, created an archive containing 3,363 issues and 93,840 articles, created an "Table of contents" style index page for each issues from 2013 to 1929 (3,079), as well as a child theme based on Twenty Twenty-Five.',
  },
  {
    slug: '005-force',
    title: 'Force',
    date: 'October 2026',
    description: 'Four range sliders for the d3 forces: manyBody, center, collide, and x/y.',
  },
  {
    slug: '004-blockchain',
    title: 'Blockchain',
    date: 'July 2026',
    description: 'Swaying field of wireframe boxes over a black-to-blue gradient, with orbit controls.',
  },
  {
    // Census ACS API URL builder
    url: 'https://bostonglobe.github.io/census-url-builder/',
    title: 'Census ACS API URL Builder',
    date: 'June 2026',
    description: 'A user interface to build Census Bureau\'s American Community Survey API URLs.',
  },
  {
    // Japanese American Population Map
    url: 'https://pacificcitizen.org/interactives/japanese-american-population/',
    title: 'Japanese American Population Map',
    date: 'May 2026',
    description: 'Census ACS dta in MapBox GL JS for Pacific Citizen/JACL.',
  },
  {
    slug: '003-stage',
    title: 'Stage',
    date: 'May 2026',
    description: 'Theatrical stage scene with spotlights.',
  },
  {
    // Maine Concierge
    url: 'https://maine-concierge-public.web.app/',
    title: 'Maine Concierge',
    date: 'March 2026',
    description: 'Eating at every restaurant on the peninsula of Portland, Maine since 2018.',
  },
  {
    url: 'https://daigofuji.github.io/baseball-card-database/',
    title: 'Ichiro baseball cards',
    date: 'April 2025',
    description: 'Baseball cards collection display.',
  },
  {
    slug: '002-rainbow-swarm',
    title: 'Rainbow Swarm',
    date: 'February 2025',
    description: 'Rainbow-shifting 3D text above an instanced particle swarm that chases the cursor.',
  },
  {
    slug: '001-sagarifuji',
    title: 'Sagarifuji',
    date: 'March 2025',
    description: 'Rotating Sagari-Fuji Kamon with a clickable Fujiwara that cycles through rainbow color.',
  },
  {
    // Maine JS
    url: 'https://daigofuji.github.io/maine-three-js-sept-2025/1',
    title: 'Taming Three.js with React Three Fiber',
    date: 'September 2025',
    description: 'Presented at Maine JS Lightning Talk, September 9, 2025. Made using slidev.',
  },
]
