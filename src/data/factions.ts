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
