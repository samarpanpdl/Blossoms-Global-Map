// src/api/mock.ts
// Sample data for development only. People, organisations and supporter points are made up.
import type { Artist, Changemaker, LngLat, Pin, Ripple } from '../types';

const img = (seed: string) => `https://picsum.photos/seed/${seed}/400/300`;

type ChangemakerSeed = Omit<Changemaker, 'kind' | 'rippleCount' | 'imageUrl'> & { imageUrl?: string };
type ArtistSeed = Omit<Artist, 'kind' | 'rippleCount' | 'imageUrl' | 'gallery'> & { imageUrl?: string };

const changemakerSeeds: ChangemakerSeed[] = [
  { id: 'c1', name: 'Greenbelt Girls', intro: 'Greenbelt regeneration and upkeep in urban areas across Nairobi.',
    founder: 'Wanjiru Mwangi', sdgs: [15, 11, 13], continent: 'Africa', country: 'Kenya', city: 'Nairobi',
    position: [36.82, -1.29], keywords: ['trees', 'urban', 'women'], imageUrl: img('greenbelt'),
    website: 'https://example.com', instagram: 'https://example.com/instagram' },
  { id: 'c2', name: 'Kibera Code Club', intro: 'After-school digital skills for young people.',
    founder: 'Brian Otieno', sdgs: [4, 8], continent: 'Africa', country: 'Kenya', city: 'Nairobi',
    position: [36.79, -1.31], keywords: ['education', 'technology', 'youth'] }, // no image
  { id: 'c3', name: 'Himal Water Collective', intro: 'Spring protection and clean water for hill villages.',
    founder: 'Sita Gurung', sdgs: [6, 3], continent: 'Asia', country: 'Nepal', city: 'Pokhara',
    position: [83.99, 28.21], keywords: ['water', 'health'], imageUrl: img('himal') },
  { id: 'c4', name: 'Reef Keepers', intro: 'Community coral restoration and reef monitoring.',
    founder: 'Maria Santos', sdgs: [14, 13], continent: 'Asia', country: 'Philippines', city: 'Cebu',
    position: [123.89, 10.31], keywords: ['ocean', 'coral'], imageUrl: img('reef') },
  { id: 'c5', name: 'Andes Weavers Fund', intro: 'Fair income for Indigenous women weavers.',
    founder: 'Rosa Quispe', sdgs: [5, 8, 1], continent: 'South America', country: 'Peru', city: 'Cusco',
    position: [-71.97, -13.53], keywords: ['textiles', 'women', 'livelihoods'], imageUrl: img('andes') },
  { id: 'c6', name: 'Favela Solar', intro: 'Rooftop solar and training for local installers.',
    founder: 'Lucas Ferreira', sdgs: [7, 8], continent: 'South America', country: 'Brazil', city: 'Rio de Janeiro',
    position: [-43.17, -22.91], keywords: ['energy', 'solar'], imageUrl: img('solar') },
  { id: 'c7', name: 'Second Plate', intro: 'Surplus food rescued and shared with neighbours.',
    founder: 'Jordan Lee', sdgs: [2, 12], continent: 'North America', country: 'Canada', city: 'Vancouver',
    position: [-123.12, 49.28], keywords: ['food', 'waste'], imageUrl: img('plate') },
  { id: 'c8', name: 'Open Door Shelter Project', intro: 'Safe housing and legal help for new arrivals.',
    founder: 'Amira Haddad', sdgs: [10, 16, 11], continent: 'Europe', country: 'Germany', city: 'Berlin',
    position: [13.4, 52.52], keywords: ['housing', 'refugees'], imageUrl: img('shelter') },
  { id: 'c9', name: 'Bush Classroom', intro: 'Land-based learning led by local elders.',
    founder: 'Kirra Williams', sdgs: [4, 15], continent: 'Oceania', country: 'Australia', city: 'Darwin',
    position: [130.84, -12.46], keywords: ['education', 'culture', 'land'], imageUrl: img('bush') },
  { id: 'c10', name: 'Clinic on Wheels', intro: 'Mobile health visits for remote settlements.',
    founder: 'Kwame Mensah', sdgs: [3, 9, 17], continent: 'Africa', country: 'Ghana', city: 'Tamale',
    position: [-0.84, 9.4], keywords: ['health', 'rural'], imageUrl: img('clinic') },
];

const artistSeeds: ArtistSeed[] = [
  { id: 'a1', name: 'Angela Kama', intro: 'Contemporary artist from Jaipur.', continent: 'Asia', country: 'India',
    city: 'Jaipur', position: [75.79, 26.91], keywords: ['painting', 'contemporary'], imageUrl: img('angela') },
  { id: 'a2', name: 'Diego Ramos', intro: 'Muralist working with natural pigments.', continent: 'South America',
    country: 'Peru', city: 'Lima', position: [-77.04, -12.05], keywords: ['mural', 'pigment'], imageUrl: img('diego') },
  { id: 'a3', name: 'Yuki Tanaka', intro: 'Printmaker inspired by tides.', continent: 'Asia', country: 'Japan',
    city: 'Kyoto', position: [135.77, 35.01], keywords: ['printmaking', 'woodblock'], imageUrl: img('yuki') },
  { id: 'a4', name: 'Amina Diallo', intro: 'Textile artist using hand-dyed cloth.', continent: 'Africa',
    country: 'Senegal', city: 'Dakar', position: [-17.47, 14.72], keywords: ['textile', 'indigo'], imageUrl: img('amina') },
  { id: 'a5', name: 'Elena Rossi', intro: 'Ceramicist making vessels from local clay.', continent: 'Europe',
    country: 'Italy', city: 'Florence', position: [11.26, 43.77], keywords: ['ceramics'] }, // no image
  { id: 'a6', name: 'Noah Bennett', intro: 'Documentary photographer.', continent: 'North America',
    country: 'United States', city: 'Portland', position: [-122.68, 45.52], keywords: ['photography'], imageUrl: img('noah') },
  { id: 'a7', name: 'Mele Tupou', intro: 'Contemporary tapa cloth artist.', continent: 'Oceania',
    country: 'New Zealand', city: 'Auckland', position: [174.76, -36.85], keywords: ['tapa', 'textile'], imageUrl: img('mele') },
  { id: 'a8', name: 'Bikash Shrestha', intro: 'Paubha painter from the Kathmandu Valley.', continent: 'Asia',
    country: 'Nepal', city: 'Kathmandu', position: [85.32, 27.71], keywords: ['painting', 'paubha'], imageUrl: img('bikash') },
  { id: 'a9', name: 'Ingrid Solberg', intro: 'Glass artist working with recycled bottles.', continent: 'Europe',
    country: 'Norway', city: 'Bergen', position: [5.32, 60.39], keywords: ['glass', 'recycled'], imageUrl: img('ingrid') },
  { id: 'a10', name: 'Carlos Mendez', intro: 'Sculptor working in reclaimed wood.', continent: 'North America',
    country: 'Mexico', city: 'Oaxaca', position: [-96.72, 17.07], keywords: ['sculpture', 'wood'], imageUrl: img('carlos') },
];

// [changemaker, artist, supporter position, primary SDG]
const rippleSeeds: [string, string, LngLat, number][] = [
  ['c1', 'a1', [-0.12, 51.5], 15],
  ['c1', 'a1', [72.87, 19.07], 11],
  ['c1', 'a4', [2.35, 48.85], 13],
  ['c1', 'a9', [10.75, 59.91], 15],
  ['c2', 'a4', [-74.0, 40.71], 4],
  ['c2', 'a5', [9.19, 45.46], 8],
  ['c3', 'a8', [103.82, 1.35], 6],
  ['c3', 'a8', [151.21, -33.87], 3],
  ['c3', 'a1', [55.27, 25.2], 6],
  ['c4', 'a3', [139.69, 35.68], 14],
  ['c4', 'a7', [-118.24, 34.05], 14], // crosses the Pacific
  ['c4', 'a3', [126.98, 37.57], 13],
  ['c5', 'a2', [-58.38, -34.6], 5],
  ['c5', 'a10', [-99.13, 19.43], 8],
  ['c5', 'a2', [-3.7, 40.42], 1],
  ['c6', 'a2', [-9.14, 38.72], 7],
  ['c6', 'a10', [-79.38, 43.65], 8],
  ['c7', 'a6', [-122.33, 47.61], 2],
  ['c7', 'a3', [135.5, 34.69], 12], // crosses the Pacific
  ['c8', 'a5', [4.9, 52.37], 10],
  ['c8', 'a9', [18.07, 59.33], 16],
  ['c9', 'a7', [144.96, -37.81], 4],
  ['c9', 'a7', [-157.86, 21.31], 15], // crosses the Pacific
  ['c10', 'a4', [-0.19, 5.6], 3],
  ['c10', 'a6', [-87.63, 41.88], 17],
];

export const ripples: Ripple[] = rippleSeeds.map(
  ([changemakerId, artistId, supporterPosition, sdg], i) => ({
    id: `r${i + 1}`, changemakerId, artistId, supporterPosition, sdg,
  }),
);

const countFor = (id: string) =>
  ripples.filter((r) => r.changemakerId === id || r.artistId === id).length;

const changemakers: Changemaker[] = changemakerSeeds.map((c) => ({
  ...c, kind: 'changemaker', rippleCount: countFor(c.id),
}));

const artists: Artist[] = artistSeeds.map((a) => ({
  ...a, kind: 'artist', rippleCount: countFor(a.id),
  gallery: [1, 2, 3].map((n) => img(`${a.id}-work-${n}`)),
}));

export const pins: Pin[] = [...changemakers, ...artists];