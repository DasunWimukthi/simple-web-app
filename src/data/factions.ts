export type Allegiance = 'Imperium' | 'Chaos' | 'Xenos'

export interface Faction {
  id: string
  name: string
  allegiance: Allegiance
  motto: string
  summary: string
  lore: string
  image: string
}

export const FACTIONS: Faction[] = [
  {
    id: 'astartes',
    name: 'Adeptus Astartes',
    allegiance: 'Imperium',
    motto: 'And They Shall Know No Fear',
    summary: 'Genetically engineered super-soldiers clad in ceramite power armor, the Emperor’s Angels of Death.',
    lore: 'Organized into autonomous Chapters of a thousand battle-brothers, the Space Marines are humanity’s ultimate shock troops. Deployed into the deadliest warzones via drop pod and strike cruiser, each Astartes carries centuries of martial discipline and unwavering devotion.',
    image: '/images/faction-astartes.jpg',
  },
  {
    id: 'mechanicus',
    name: 'Adeptus Mechanicus',
    allegiance: 'Imperium',
    motto: 'The Flesh Is Weak',
    summary: 'The cybernetic Tech-Priests of Mars, guardians of ancient technology and sacred machine-spirits.',
    lore: 'Bound by the Treaty of Mars, the Cult Mechanicus maintains the Imperium’s starships, titans, and forge worlds. To them, knowledge is divine and every mechanism houses a spirit to be appeased through binary litanies and sacred oils.',
    image: '/images/faction-mechanicus.jpg',
  },
  {
    id: 'chaos',
    name: 'Chaos Space Marines',
    allegiance: 'Chaos',
    motto: 'Death to the False Emperor',
    summary: 'Traitor Legions corrupted by the Warp, waging an eternal Long War from the Eye of Terror.',
    lore: 'Once the proud crusaders of the Great Crusade, half of the Space Marine Legions turned against Terra during the Horus Heresy. Twisted by the Dark Gods, their warbands raid realspace in search of vengeance, souls, and daemonhood.',
    image: '/images/faction-chaos.jpg',
  },
  {
    id: 'aeldari',
    name: 'Aeldari Craftworlds',
    allegiance: 'Xenos',
    motto: 'Masters of the Webway',
    summary: 'An ancient, psychic starfaring race clinging to survival aboard continent-sized Craftworlds.',
    lore: 'Having birthed a Chaos God in the cataclysmic Fall of their empire, the surviving Aeldari walk rigid Paths of discipline to shield their souls from damnation, guiding fate with peerless speed, foresight, and wraithbone craft.',
    image: '/images/faction-aeldari.jpg',
  },
  {
    id: 'necrons',
    name: 'Necron Dynasties',
    allegiance: 'Xenos',
    motto: 'Our Number Is Legion',
    summary: 'Immortal skeletal androids awakening from sixty million years of stasis to reclaim the stars.',
    lore: 'Long before humanity walked Terra, the Necrontyr traded their mortal flesh for living metal bodies. Now their Tomb Worlds stir across the galaxy, unleashing gauss weaponry and reality-bending star-god shards.',
    image: '/images/faction-necrons.jpg',
  },
  {
    id: 'tyranids',
    name: 'Tyranid Hive Fleets',
    allegiance: 'Xenos',
    motto: 'The Great Devourer',
    summary: 'An extragalactic swarm of adaptive bio-organisms driven by a single, insatiable Hive Mind.',
    lore: 'Descending from the dark void between galaxies, Tyranid Hive Fleets strip entire worlds down to bare bedrock, harvesting all biomass to evolve deadlier bio-titans and overwhelm every defender in their path.',
    image: '/images/faction-tyranids.jpg',
  },
]

export interface TimelineEra {
  era: string
  title: string
  description: string
}

export const TIMELINE: TimelineEra[] = [
  {
    era: 'M25 — M30',
    title: 'Age of Strife',
    description:
      'Warp storms shatter humanity’s golden interstellar federation, plunging isolated worlds into centuries of darkness and xenos predation.',
  },
  {
    era: 'M30 — M31',
    title: 'The Great Crusade & Horus Heresy',
    description:
      'The Emperor unites Terra and leads the Space Marine Legions to reclaim the stars, only for Warmaster Horus to ignite a galaxy-spanning civil war.',
  },
  {
    era: 'M32 — M41',
    title: 'The Long Vigil',
    description:
      'Enthroned upon the Golden Throne, the Emperor’s psychic beacon guides Imperial fleets through ten millennia of relentless siege and superstition.',
  },
  {
    era: 'M42',
    title: 'Era Indomitus',
    description:
      'The Great Rift tears the galaxy in two. Returned Primarch Roboute Guilliman launches the Indomitus Crusade to hold back the encroaching dark.',
  },
]

export interface ChaosGod {
  id: string
  name: string
  title: string
  domain: string
  realm: string
  sacredNumber: string
  accent: string
  summary: string
  lore: string
  image: string
}

export const CHAOS_GODS: ChaosGod[] = [
  {
    id: 'khorne',
    name: 'Khorne',
    title: 'The Blood God',
    domain: 'War, Wrath & Martial Honor',
    realm: 'The Brass Citadel',
    sacredNumber: 'VIII',
    accent: '#dc2626',
    summary: 'Lord of Battle and Skulls, fueled by every act of rage and bloodshed across the galaxy.',
    lore: 'Seated atop a mountain of skulls within the Brass Citadel, Khorne despises sorcery and cowardice alike. His berserkers—chief among them the World Eaters—charge into battle chanting "Blood for the Blood God! Skulls for the Skull Throne!"',
    image: '/images/chaos-khorne.jpg',
  },
  {
    id: 'tzeentch',
    name: 'Tzeentch',
    title: 'Architect of Fate',
    domain: 'Change, Sorcery & Ambition',
    realm: 'The Crystal Labyrinth',
    sacredNumber: 'IX',
    accent: '#38bdf8',
    summary: 'Master of Warp-craft and endless schemes, weaving destinies across past, present, and future.',
    lore: 'From the shifting spires of the Crystal Labyrinth, Tzeentch watches every mortal ambition unfold. His Thousand Sons sorcerers trade sanity and flesh for forbidden arcane mastery, forever chasing the next grand design.',
    image: '/images/chaos-tzeentch.jpg',
  },
  {
    id: 'nurgle',
    name: 'Nurgle',
    title: 'Lord of Decay',
    domain: 'Pestilence, Entropy & Rebirth',
    realm: 'The Garden of Nurgle',
    sacredNumber: 'VII',
    accent: '#4ade80',
    summary: 'The Plaguefather who embraces inevitable rot, granting his followers resilience beyond mortal pain.',
    lore: 'Within his festering Garden, Grandfather Nurgle brews joyous plagues of endless variety. The Death Guard march in his name, bloated and unyielding, spreading both contagion and dark paternal mercy.',
    image: '/images/chaos-nurgle.jpg',
  },
  {
    id: 'slaanesh',
    name: 'Slaanesh',
    title: 'The Prince of Pleasure',
    domain: 'Excess, Perfection & Obsession',
    realm: 'The Palace of Slaanesh',
    sacredNumber: 'VI',
    accent: '#d946ef',
    summary: 'She Who Thirsts—born from the Fall of the Aeldari, incarnating every extreme of sensation, pride, and desire.',
    lore: 'Youngest yet most seductive of the Ruinous Powers, Slaanesh rules six concentric circles of temptation within the Palace of Pleasure. Driven by an insatiable hunger for perfection and sensory excess, the Dark Prince commands the Emperor’s Children and lures mortals into ruin through pride, artistry, and obsession.',
    image: '/images/chaos-slaanesh.jpg',
  },
]

export interface EmperorPillar {
  label: string
  detail: string
}

export const EMPEROR_LORE = {
  eyebrow: 'Terra // Sanctum Imperialis',
  name: 'The Emperor of Mankind',
  title: 'Master of Mankind · Lord of the Imperium · The Undying God',
  quote: '“He who stands upon the Golden Throne, whose light pierces the Warp and holds back the dark.”',
  summary:
    'The immortal psyker-lord who united humanity from the ashes of Old Night, forged the Primarchs and Space Marine Legions, and now endures in eternal agony atop the Golden Throne to keep the Imperium alive.',
  lore:
    'Mortally wounded by his favored son Horus at the climax of the Horus Heresy, the Emperor was interred within the arcane life-support engines of the Golden Throne beneath the Imperial Palace on Holy Terra. For ten thousand years, His shattered body has remained suspended between life and death—sustaining the psychic beacon of the Astronomican, sealing the shattered Webway gate beneath Terra, and warding humanity’s soul against the Ruinous Powers of Chaos.',
  image: '/images/emperor-mankind.jpg',
  pillars: [
    {
      label: 'The Golden Throne',
      detail: 'Ancient arcane apparatus preserving His lingering spark of life beneath Holy Terra.',
    },
    {
      label: 'The Astronomican',
      detail: 'A psychic lighthouse projected across the Warp, guiding Imperial voidships between the stars.',
    },
    {
      label: 'The Imperial Creed',
      detail: 'Though He once forbade worship, billions across a million worlds revere Him as the God-Emperor.',
    },
  ] satisfies EmperorPillar[],
}

export const FALL_OF_AELDARI_POST = {
  eyebrow: 'Lexicanum // M30 Cataclysm',
  title: 'How the Aeldari Birthed Slaanesh',
  subtitle: 'The Fall of an Empire & the Birth of She Who Thirsts',
  paragraphs: [
    'At the height of their power, the Aeldari ruled the galaxy without rival. Freed from toil, war, and even death—for their souls could simply be reborn—an entire civilization was left with nothing left to conquer except sensation itself.',
    'Over millennia, boredom curdled into decadence. Across their core worlds, Aeldari society abandoned restraint for ever-more extreme pursuits of pleasure, vanity, cruelty, and artistic obsession. Every desire was indulged; every taboo was shattered.',
    'What the Aeldari forgot was that they are a profoundly psychic race. Every surge of pride, euphoria, and depravity echoed directly into the Immaterium. Across thousands of years, those trillions of twisted emotions coalesced in the dark between dimensions, slowly gestating into a single, ravenous consciousness.',
    'In the 30th Millennium, that god finally awoke. With a psychic birth-scream that tore reality apart, Slaanesh—the Prince of Pleasure—burst into existence, obliterating the heart of the Aeldari Empire, consuming billions of souls, and carving the Eye of Terror into realspace.',
  ],
  survivors: [
    {
      name: 'Craftworld Aeldari',
      detail:
        'Fled aboard continent-sized ark-ships before the end and now bind themselves to rigid Paths and Spirit Stones.',
    },
    {
      name: 'Exodites',
      detail:
        'Abandoned the core worlds early for harsh frontier planets, living in harmony with ancient World Spirits.',
    },
    {
      name: 'Drukhari',
      detail:
        'Survived deep inside the Webway city of Commorragh—yet must feed on the suffering of others to stave off Slaanesh.',
    },
  ],
  closing: 'Slaanesh was not an alien invader. It was the Aeldari’s own reflection, made immortal.',
}



