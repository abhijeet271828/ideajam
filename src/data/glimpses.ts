import { Glimpse, IdeaItem, SynthesizedSparkBlueprint } from '../types';

// Curated high quality glimpses matching the rich aesthetic from the reference video
export const GLIMPSES: Glimpse[] = [
  {
    id: 'g-center',
    title: 'Curly Golden Aura',
    creator: 'Elena Rostova',
    category: 'editorial',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    color: '#e0a96d',
    palette: ['#e0a96d', '#1b2d23', '#2a4436', '#f2d5b6', '#02140d'],
    mood: 'Warm / Radiant / Expressive',
    keywords: ['portrait', 'golden light', 'analog warmth', 'empathy'],
    description: 'Central glimpse from the opening scene of IdeaJam.'
  },
  {
    id: 'g-1',
    title: 'Circular Mirror Reflection',
    creator: 'Marco V.',
    category: 'editorial',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    color: '#f97316',
    palette: ['#f97316', '#fdba74', '#1e293b', '#0f172a', '#38bdf8'],
    mood: 'Introspective / Geometric',
    keywords: ['optics', 'reflection', 'perspective', 'studio'],
    description: 'Warm lighting captured through a circular vantage point.'
  },
  {
    id: 'g-2',
    title: 'Minimalist Studio Seated',
    creator: 'Sora Tanaka',
    category: 'design',
    url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    color: '#ffffff',
    palette: ['#ffffff', '#cbd5e1', '#475569', '#1e293b', '#0f172a'],
    mood: 'Monochrome / Precise',
    keywords: ['minimalism', 'form', 'silence', 'shadows'],
    description: 'Clean monochrome studio composition.'
  },
  {
    id: 'g-3',
    title: 'Retro Van Roadtrip',
    creator: 'Leo & Maya',
    category: 'cinema',
    url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    color: '#38bdf8',
    palette: ['#38bdf8', '#0284c7', '#fbbf24', '#f87171', '#0f172a'],
    mood: 'Nostalgic / Cinematic',
    keywords: ['nomad', 'horizon', 'analog 35mm', 'freedom'],
    description: 'Vintage turquoise van parked under coastal skies.'
  },
  {
    id: 'g-4',
    title: 'Desert Dunes Mirage',
    creator: 'Amira Hadid',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    color: '#fbbf24',
    palette: ['#fbbf24', '#d97706', '#92400e', '#fef3c7', '#451a03'],
    mood: 'Expansive / Timeless',
    keywords: ['sand', 'wind patterns', 'solitude', 'gradient'],
    description: 'Golden hour shadows across endless sahara dunes.'
  },
  {
    id: 'g-5',
    title: 'Crimson Balloon Performance',
    creator: 'Jean-Luc D.',
    category: 'abstract',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    color: '#ef4444',
    palette: ['#ef4444', '#b91c1c', '#fee2e2', '#18181b', '#27272a'],
    mood: 'Surreal / Dramatic',
    keywords: ['contrast', 'performance', 'red sphere', 'tension'],
    description: 'Surreal giant red balloon performance art.'
  },
  {
    id: 'g-6',
    title: 'Sunlit Tennis Court',
    creator: 'Chloe Blanc',
    category: 'design',
    url: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=800&q=80',
    color: '#22c55e',
    palette: ['#22c55e', '#15803d', '#facc15', '#ffffff', '#14532d'],
    mood: 'Energetic / Playful',
    keywords: ['court', 'geometry', 'athletics', 'verve'],
    description: 'Emerald clay court bathed in sharp morning light.'
  },
  {
    id: 'g-7',
    title: 'Disco Ball Glamour',
    creator: 'Vincent Ray',
    category: 'cinema',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    color: '#a855f7',
    palette: ['#a855f7', '#7e22ce', '#38bdf8', '#f43f5e', '#030712'],
    mood: 'Electric / Specular',
    keywords: ['light scatter', 'nightlife', 'spark', 'refraction'],
    description: 'Silver specular reflections dancing in a dark lounge.'
  },
  {
    id: 'g-8',
    title: 'Urban Architecture Perspective',
    creator: 'Zaha K.',
    category: 'architecture',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    color: '#94a3b8',
    palette: ['#94a3b8', '#64748b', '#334155', '#e2e8f0', '#0f172a'],
    mood: 'Structural / Modernist',
    keywords: ['concrete', 'cantilever', 'skyward', 'grid'],
    description: 'Geometric cantilevered lines against open sky.'
  },
  {
    id: 'g-9',
    title: 'Cyberpunk Neon Alley',
    creator: 'Kenji Sato',
    category: 'cyber',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    color: '#ec4899',
    palette: ['#ec4899', '#06b6d4', '#8b5cf6', '#10b981', '#030712'],
    mood: 'Futuristic / High-Tech',
    keywords: ['tokyo', 'neon rain', 'hologram', 'nightwalk'],
    description: 'Tokyo street drenched in magenta and teal rain lights.'
  },
  {
    id: 'g-10',
    title: 'Botanical Glasshouse',
    creator: 'Linnea Berg',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80',
    color: '#10b981',
    palette: ['#10b981', '#059669', '#047857', '#a7f3d0', '#022c22'],
    mood: 'Biophilic / Serene',
    keywords: ['flora', 'greenhouse', 'oxygen', 'organic lattice'],
    description: 'Verdant tropical plants enclosed in iron and glass architecture.'
  },
  {
    id: 'g-11',
    title: 'Analog Synthesizer Knobs',
    creator: 'Dorian Gray',
    category: 'design',
    url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    color: '#f59e0b',
    palette: ['#f59e0b', '#d97706', '#27272a', '#52525b', '#18181b'],
    mood: 'Tactile / Sonic',
    keywords: ['modular synth', 'oscilloscope', 'knobs', 'waveform'],
    description: 'Close-up precision brass and aluminum knobs on analog oscillator.'
  },
  {
    id: 'g-12',
    title: 'Chromatic Prism Beam',
    creator: 'Astrid Lind',
    category: 'abstract',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
    color: '#06b6d4',
    palette: ['#06b6d4', '#ec4899', '#eab308', '#8b5cf6', '#0f172a'],
    mood: 'Optic / Luminous',
    keywords: ['dispersion', 'wavelength', 'crystal', 'spectrum'],
    description: 'White light refracted into vibrant rainbow wavelengths through crystal.'
  },
  {
    id: 'g-13',
    title: 'Brutalist Concrete Curve',
    creator: 'Felix Meyer',
    category: 'architecture',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    color: '#cbd5e1',
    palette: ['#cbd5e1', '#94a3b8', '#475569', '#334155', '#1e293b'],
    mood: 'Monolithic / Bold',
    keywords: ['brutalism', 'shadow', 'texture', 'architecture'],
    description: 'Sweeping architectural curve casting dramatic shadows.'
  },
  {
    id: 'g-14',
    title: 'Deep Forest Pine Mist',
    creator: 'Nadia Thorne',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80',
    color: '#047857',
    palette: ['#047857', '#065f46', '#064e3b', '#6ee7b7', '#022c22'],
    mood: 'Mysterious / Calming',
    keywords: ['canopy', 'fog', 'evergreen', 'wilderness'],
    description: 'Morning mist drifting through tall evergreen pines.'
  },
  {
    id: 'g-15',
    title: 'Holographic Fluid Sphere',
    creator: 'Kaelen Vance',
    category: 'cyber',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    color: '#8b5cf6',
    palette: ['#8b5cf6', '#6366f1', '#ec4899', '#38bdf8', '#0f172a'],
    mood: 'Generative / Liquid',
    keywords: ['iridescence', '3D render', 'quantum', 'viscosity'],
    description: 'Iridescent liquid chrome floating in zero gravity.'
  },
  {
    id: 'g-16',
    title: 'Emerald Pool Ripples',
    creator: 'Lucia Greco',
    category: 'design',
    url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80',
    color: '#10b981',
    palette: ['#10b981', '#14b8a6', '#0f766e', '#99f6e4', '#042f2e'],
    mood: 'Aquatic / Clean',
    keywords: ['caustics', 'refraction', 'cyan', 'zen'],
    description: 'Sunlight caustics shimmering across clear turquoise water.'
  },
  {
    id: 'g-17',
    title: 'Kinetic Light Wand',
    creator: 'David Sparks',
    category: 'cinema',
    url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    color: '#06b6d4',
    palette: ['#06b6d4', '#3b82f6', '#8b5cf6', '#c084fc', '#020617'],
    mood: 'Dynamic / Luminous',
    keywords: ['long exposure', 'trail', 'motion blur', 'flow'],
    description: 'Long exposure light painting in cavernous warehouse.'
  },
  {
    id: 'g-18',
    title: 'Cyberpunk Drone Pilot',
    creator: 'Tariq Al-Mansoor',
    category: 'cyber',
    url: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80',
    color: '#10b981',
    palette: ['#10b981', '#34d399', '#047857', '#064e3b', '#02140d'],
    mood: 'Augmented / Stealth',
    keywords: ['AR headset', 'HUD', 'pilot', 'telemetry'],
    description: 'AR visor glowing emerald in midnight command bay.'
  }
];

// Helper to generate a massive 108-tile matrix grid for deep zoom
export function getExpandedGridTiles(totalCount: number = 108): Glimpse[] {
  const list: Glimpse[] = [];
  for (let i = 0; i < totalCount; i++) {
    const base = GLIMPSES[i % GLIMPSES.length];
    list.push({
      ...base,
      id: `tile-${i}-${base.id}`,
    });
  }
  return list;
}

// Sample platform ideas for Ideajam
export const SAMPLE_IDEAS: IdeaItem[] = [
  {
    id: 'idea-1',
    title: 'Synesthesia Canvas',
    tagline: 'An AI engine that translates live ambient sound and music into generative oil painting textures.',
    author: 'Kaelen Vance',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    category: 'Art & Tech',
    tags: ['Generative AI', 'Audio', 'WebGL', 'Creative Tech'],
    votes: 342,
    hasVoted: false,
    coverImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80',
    createdAt: '2 hours ago',
    glimpsesCount: 14,
    sourceGlimpseIds: ['g-center', 'g-11', 'g-15'],
    specs: {
      techStack: 'Web Audio API, GLSL Shaders, Gemini Multimodal',
      targetAudience: 'Musicians, Digital Artists, Installation Designers',
      designVibe: 'Organic generative fluid with tactile brush strokes'
    },
    remixCount: 18
  },
  {
    id: 'idea-2',
    title: 'Zero-Waste Modular Shelter',
    tagline: 'Flat-pack emergency kinetic dwellings constructed from recycled carbon fiber and mycelium insulation.',
    author: 'Sora Tanaka',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    category: 'Architecture',
    tags: ['Sustainability', 'Modular', 'Architecture', 'Ecology'],
    votes: 289,
    hasVoted: false,
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    createdAt: '5 hours ago',
    glimpsesCount: 8,
    sourceGlimpseIds: ['g-8', 'g-13'],
    specs: {
      techStack: 'MycoComposite Biomaterials, CNC Parametric Joints',
      targetAudience: 'Humanitarian Relief, Eco-Tourism, Off-grid Dwellers',
      designVibe: 'Geometric precision with biophilic earth tones'
    },
    remixCount: 9
  },
  {
    id: 'idea-3',
    title: 'Prismatic Spatial Clock',
    tagline: 'A hardware desktop time sculpture that uses polarized lasers to cast real-time chromatic daylight angles.',
    author: 'Marco Valente',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    category: 'Industrial Design',
    tags: ['Hardware', 'Optics', 'Minimalism', 'Timepiece'],
    votes: 412,
    hasVoted: true,
    coverImage: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80',
    createdAt: 'Yesterday',
    glimpsesCount: 22,
    sourceGlimpseIds: ['g-1', 'g-12'],
    specs: {
      techStack: '520nm Solid State Diode, Borosilicate Prism, ESP32',
      targetAudience: 'Architects, Creators, Horology Collectors',
      designVibe: 'Precision machined anodized aluminum & crystal'
    },
    remixCount: 34
  },
  {
    id: 'idea-4',
    title: 'Bioluminescent Urban Pathways',
    tagline: 'Replacing streetlights with genetically resilient moss tiles that glow in response to pedestrian footsteps.',
    author: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=200&q=80',
    category: 'Urban Future',
    tags: ['BioTech', 'Clean Energy', 'Civic Design'],
    votes: 567,
    hasVoted: false,
    coverImage: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80',
    createdAt: '2 days ago',
    glimpsesCount: 31,
    sourceGlimpseIds: ['g-10', 'g-14'],
    specs: {
      techStack: 'Engineered Luciferin Enzymes, Piezoelectric Substrates',
      targetAudience: 'Smart Cities, Urban Planners, Landscape Architects',
      designVibe: 'Emerald nocturnal glow with natural organic moss bed'
    },
    remixCount: 52
  },
  {
    id: 'idea-5',
    title: 'Haptic Cinema Garments',
    tagline: 'Wearable tactile vests that render low-frequency acoustic vibrations and thermal sensations for indie films.',
    author: 'Kenji Sato',
    avatar: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=200&q=80',
    category: 'Cinema Tech',
    tags: ['Haptics', 'Film', 'Immersive', 'Wearables'],
    votes: 198,
    hasVoted: false,
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    createdAt: '3 days ago',
    glimpsesCount: 19,
    sourceGlimpseIds: ['g-9', 'g-18'],
    specs: {
      techStack: 'Voice Coil Actuators, Bluetooth Low Latency, Spatial Audio',
      targetAudience: 'Cinemaphiles, VR Enthusiasts, Game Developers',
      designVibe: 'Technical mesh with cybernetic luminescent accents'
    },
    remixCount: 14
  }
];

export const JAM_PROMPTS = [
  "Design a communication device for deep-sea biologists in 2050.",
  "Invent a packaging material that completely biodegrades into flower fertilizer when rinsed with water.",
  "Create an interactive typography system that changes weight based on ambient room noise.",
  "Conceptualize a zero-gravity kitchen utensil for long-duration space journeys.",
  "Design a public transit shelter that purifies 10,000 cubic meters of city air per day.",
  "Create a digital camera that only captures electromagnetic spectrum invisible to human eyes.",
  "Design an acoustic noise-cancelling wearable that converts city traffic roar into melodic ambient music.",
  "Invent a modular desk accessory that physicalizes your digital focus score using liquid magnetic ferrofluid."
];

// Smart Procedural Neural Idea Fusion Generator
export function generateIdeaFusion(
  glimpses: Glimpse[],
  customAngle?: string
): SynthesizedSparkBlueprint {
  const primary = glimpses[0] || GLIMPSES[0];
  const secondary = glimpses[1] || GLIMPSES[1];
  const tertiary = glimpses[2] || GLIMPSES[2];

  const primaryKeywords = primary.keywords || [primary.category, 'form'];
  const secondaryKeywords = secondary.keywords || [secondary.category, 'light'];

  const titles = [
    `${primary.title.split(' ')[0]} ${secondary.title.split(' ').slice(-1)[0]} Protocol`,
    `Project Chroma: ${primaryKeywords[0]} + ${secondaryKeywords[0]}`,
    `Kinetic ${primary.category.toUpperCase()} Interface`,
    `Neural ${primaryKeywords[1] || 'Flow'} Synthesizer`,
    `Bio-${secondaryKeywords[0] || 'Lattice'} Matrix`,
  ];

  const taglines = [
    `A hybrid innovation bridging ${primary.category} aesthetics with ${secondary.category} spatial interactions.`,
    `Merging the raw texture of ${primary.title.toLowerCase()} with adaptive systems inspired by ${secondary.title.toLowerCase()}.`,
    `An experimental synthesis that transforms ambient ${primaryKeywords[0]} into responsive real-time ${secondaryKeywords[0]}.`,
    `Next-generation creative technology designed to amplify human perception through ${primary.category} tactile feedback.`
  ];

  const problems = [
    `Contemporary tools isolate visual inspiration from functional execution, leaving creators with fragmented vision boards.`,
    `High-density urban environments lack biophilic resonance and responsive spatial feedback for everyday occupants.`,
    `Traditional creative hardware remains rigid and disconnected from real-time ambient environment inputs.`
  ];

  const solutions = [
    `By fusing ${primary.category} visual cues with ${secondary.category} architecture, this project delivers an intelligent adaptive workflow.`,
    `Utilizing tactile sensory feedback and dynamic wavelength modulation, it provides immediate intuitive feedback without screen fatigue.`,
    `Constructed with modular physical components that harmonize environmental inputs into rich expressive output.`
  ];

  const randomChoice = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

  // Merge palettes
  const combinedPalette = [
    ...(primary.palette || [primary.color || '#10b981']),
    ...(secondary.palette || [secondary.color || '#38bdf8']),
    ...(tertiary ? tertiary.palette || [] : [])
  ].slice(0, 5);

  return {
    title: customAngle ? `${customAngle.slice(0, 30)}: Fusion` : randomChoice(titles),
    tagline: randomChoice(taglines),
    problemStatement: randomChoice(problems),
    solutionArchitecture: randomChoice(solutions),
    designVibe: `${primary.mood || 'Vibrant'} × ${secondary.mood || 'Modern'}`,
    techKeywords: [...primaryKeywords.slice(0, 2), ...secondaryKeywords.slice(0, 2), 'Neural Fusion', 'WebGL'],
    targetAudience: 'Multidisciplinary Designers, Technologists, Creative Engineers',
    palette: combinedPalette.length > 0 ? combinedPalette : ['#10b981', '#38bdf8', '#fbbf24', '#ec4899', '#02140d'],
    coverGlimpse: primary,
    sourceGlimpses: glimpses
  };
}
