export interface TrophyItem {
  id: string;
  index: number;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  materials: string;
  description: string;
}

export const ARCHIVE_PROJECTS: TrophyItem[] = [
  {
    id: 'rally-coimbatore-2022',
    index: 1,
    title: 'Rally of Coimbatore Gopuram Trophy',
    client: 'CASC / FMSCI Indian National Rally Championship',
    category: 'Motorsport / Rally',
    year: '2022',
    image: '/trophy1.png',
    materials: 'Anodized Brass, Multi-Layered Acrylic, Solid Metal Base',
    description: 'Inspired by South Indian temple architecture (Gopuram), combining heritage silhouette with precision rally geometry for Round 1 winner of the Indian National Rally Championship.',
  },
  {
    id: 'inrc-red-pillar-2023',
    index: 2,
    title: 'INRC Crimson Performance Monolith',
    client: 'Blueband Sports / FMSCI INRC',
    category: 'Motorsport Championship',
    year: '2023',
    image: '/trophy2.png',
    materials: 'Matte Black Anodized Aluminium, Crimson Internal Illumination, Engraved Graphics',
    description: 'A striking architectural column featuring internal crimson illumination and high-density automotive graphics celebrating speed, endurance, and rally precision.',
  },
  {
    id: 'twisted-gold-star-2024',
    index: 3,
    title: 'The Apex Twisted Star Sculpture',
    client: 'Global Achievement Awards',
    category: 'Corporate & Excellence',
    year: '2024',
    image: '/trophy3.png',
    materials: 'Polished 24k Gold Electroplated Bronze, Nero Marquina Black Marble Base',
    description: 'A continuous ribbon of sculpted gold that twists 180 degrees into a five-pointed star symbolising ascension, fluid motion, and extraordinary leadership.',
  },
  {
    id: 'sports-mirror-gold-2024',
    index: 4,
    title: 'Embaixadores Do Rei Victory Shield',
    client: 'Embaixadores Do Rei Championship',
    category: 'Sports & Athletics',
    year: '2024',
    image: '/trophy4.png',
    materials: 'Mirror Gold Acrylic, High-Gloss Composite Base, Laser-Engraved Crest',
    description: 'Capturing the dynamic energy of victory with a gold mirror acrylic athletic silhouette soaring inside a circular emblem mounted on an obsidian pedestal.',
  },
];