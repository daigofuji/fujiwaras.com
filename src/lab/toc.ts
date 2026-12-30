export interface TocEntry {
  slug?: string
  url?: string
  title: string
  date: string
  description: string
}

export const toc: TocEntry[] = [
  {
    slug: '006-swarm',
    title: '10 Million Swarm',
    date: 'December 2026',
    description: 'A swarm that chases your cursor. Drag the slider from 100 to 10 million particles. How many can your GPU take? Built with TSL and WebGPU.',
  },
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
    description: 'Used OCR and LLMs to build an archive of 3,363 issues and 93,840 articles, with a table of contents page for each of the 3,079 issues from 1929 to 2013. Also a child theme based on Twenty Twenty-Five.',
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
    description: 'A user interface to build API URLs for the Census Bureau\'s American Community Survey.',
  },
  {
    // Japanese American Population Map
    url: 'https://pacificcitizen.org/interactives/japanese-american-population/',
    title: 'Japanese American Population Map',
    date: 'May 2026',
    description: 'Census ACS data in Mapbox GL JS for Pacific Citizen/JACL.',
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
    // Maine JS
    url: 'https://daigofuji.github.io/maine-three-js-sept-2025/1',
    title: 'Taming Three.js with React Three Fiber',
    date: 'September 2025',
    description: 'Presented at Maine JS Lightning Talk, September 9, 2025. Made using slidev.',
  },
  {
    url: 'https://daigofuji.github.io/baseball-card-database/',
    title: 'Ichiro baseball cards',
    date: 'April 2025',
    description: 'Baseball cards collection display.',
  },
  {
    slug: '001-sagarifuji',
    title: 'Sagarifuji',
    date: 'March 2025',
    description: 'Rotating Sagari-Fuji Kamon with a clickable Fujiwara that cycles through rainbow colors.',
  },
  {
    slug: '002-rainbow-swarm',
    title: 'Rainbow Swarm',
    date: 'February 2025',
    description: '3D text in a swarm of rainbow particles that swing with the cursor, over a slowly shifting background.',
  },
]
