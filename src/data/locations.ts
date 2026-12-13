/**
 * Single source of truth for every Consign location.
 *
 * Adding a location = adding one entry here. Its pages
 * (/luggage-storage/<slug> and /fr/consigne-bagages/<slug>), its map pin,
 * its list card, the sitemap, llms.txt and the structured data all follow.
 *
 * status
 *   'open' : installed, the locker is in service.
 *   'soon' : signed, not installed yet. Shown as "Coming soon", no live count.
 * storageId
 *   Bobnet / BION storage id, used for the live free-locker count.
 *   Leave undefined until the locker exists in BION.
 */

export type Lang = 'en' | 'fr';
type T = Record<Lang, string>;

export interface Landmark {
  name: T;
  /** Walking time from the locker, in minutes. */
  minutes: number;
}

export interface Location {
  slug: string;
  status: 'open' | 'soon';
  /** Area name used in titles ("Luggage storage Gare de l'Est"). */
  area: T;
  /** Laundromat (host shop) name, if known. */
  host?: string;
  street: string;
  postcode: string;
  /** Arrondissement, for display ("10e" / "10th"). */
  arrondissement: T;
  lat: number;
  lng: number;
  /** Nearest metro, e.g. "Château-Landon (line 7)". */
  metro: { name: string; lines: string; minutes: number };
  /** Opening hours as displayed, and as schema.org openingHours. */
  hours: { label: T; schema: string };
  storageId?: string;
  /** Google Business Profile, once it exists. */
  google?: { placeUrl: string };
  landmarks: Landmark[];
  /** One or two sentences that make the page specific to the area. */
  intro: T;
  /** Area-specific questions, shown on the page and as FAQPage data. */
  faq: { q: T; a: T }[];
}

export const LOCATIONS: Location[] = [
  {
    slug: 'sentier',
    status: 'open',
    area: { en: 'Sentier', fr: 'Sentier' },
    street: '67 rue de Cléry',
    postcode: '75002',
    arrondissement: { en: '2nd', fr: '2e' },
    lat: 48.869062,
    lng: 2.349638,
    metro: { name: 'Sentier', lines: '3', minutes: 2 },
    hours: { label: { en: '7am–10pm, every day', fr: '7h–22h, tous les jours' }, schema: 'Mo-Su 07:00-22:00' },
    storageId: '370',
    google: { placeUrl: 'https://maps.google.com/?cid=8880977725920845078' },
    landmarks: [
      { name: { en: 'Rue Montorgueil', fr: 'Rue Montorgueil' }, minutes: 8 },
      { name: { en: 'Grands Boulevards', fr: 'Grands Boulevards' }, minutes: 9 },
      { name: { en: 'Centre Pompidou', fr: 'Centre Pompidou' }, minutes: 16 },
      { name: { en: 'Louvre', fr: 'Le Louvre' }, minutes: 21 },
    ],
    intro: {
      en: 'Our first locker, in the heart of the Sentier between Rue Montorgueil and the Grands Boulevards. Leave your bags and walk to the Louvre, the Marais or the Opéra.',
      fr: 'Notre premier casier, au cœur du Sentier, entre la rue Montorgueil et les Grands Boulevards. Laissez vos bagages et partez à pied vers le Louvre, le Marais ou l’Opéra.',
    },
    faq: [
      {
        q: { en: 'How do I get there from the metro?', fr: 'Comment venir depuis le métro ?' },
        a: {
          en: 'Get off at Sentier (line 3): the laundromat at 67 rue de Cléry is a 2-minute walk. Bonne Nouvelle (lines 8 and 9) is also close.',
          fr: 'Descendez à Sentier (ligne 3) : la laverie du 67 rue de Cléry est à 2 minutes à pied. Bonne Nouvelle (lignes 8 et 9) est aussi tout près.',
        },
      },
      {
        q: { en: 'Is it a good spot before a train?', fr: 'Est-ce pratique avant un train ?' },
        a: {
          en: 'Yes. Gare du Nord and Gare de l’Est are 10 minutes away by metro, Gare Saint-Lazare about 15.',
          fr: 'Oui. La gare du Nord et la gare de l’Est sont à 10 minutes en métro, la gare Saint-Lazare à environ 15 minutes.',
        },
      },
    ],
  },
  {
    slug: 'gare-de-l-est',
    status: 'soon',
    area: { en: 'Gare de l’Est', fr: 'Gare de l’Est' },
    host: 'Label A', // name given by Yoann ("je crois"), to confirm
    street: '4 rue du Château-Landon',
    postcode: '75010',
    arrondissement: { en: '10th', fr: '10e' },
    lat: 48.879577,
    lng: 2.362463,
    metro: { name: 'Château-Landon', lines: '7', minutes: 2 },
    hours: { label: { en: '7am–10pm, every day', fr: '7h–22h, tous les jours' }, schema: 'Mo-Su 07:00-22:00' },
    landmarks: [
      { name: { en: 'Gare de l’Est', fr: 'Gare de l’Est' }, minutes: 6 },
      { name: { en: 'Gare du Nord', fr: 'Gare du Nord' }, minutes: 9 },
      { name: { en: 'Canal Saint-Martin', fr: 'Canal Saint-Martin' }, minutes: 13 },
    ],
    intro: {
      en: 'A locker between Gare de l’Est and Gare du Nord, for the hours before a train or after you check out. Leave your bags and explore the Canal Saint-Martin hands free.',
      fr: 'Un casier entre la gare de l’Est et la gare du Nord, pour les heures avant un train ou après le check-out. Laissez vos bagages et profitez du canal Saint-Martin les mains libres.',
    },
    faq: [
      {
        q: { en: 'How far is it from the stations?', fr: 'À quelle distance des gares ?' },
        a: {
          en: 'About 6 minutes on foot from Gare de l’Est and 9 minutes from Gare du Nord (Eurostar, Thalys, RER B to the airport).',
          fr: 'Environ 6 minutes à pied de la gare de l’Est et 9 minutes de la gare du Nord (Eurostar, RER B pour l’aéroport).',
        },
      },
      {
        q: { en: 'When does it open?', fr: 'Quand ouvre-t-il ?' },
        a: {
          en: 'This locker is coming soon. Meanwhile, our Sentier locker at 67 rue de Cléry is open every day, 7am–10pm.',
          fr: 'Ce casier ouvre bientôt. En attendant, notre casier du Sentier, au 67 rue de Cléry, est ouvert tous les jours de 7h à 22h.',
        },
      },
    ],
  },
  {
    slug: 'montmartre',
    status: 'soon',
    area: { en: 'Montmartre', fr: 'Montmartre' },
    // Laundromat run by Malek.
    street: '80 rue Marguerite-de-Rochechouart',
    postcode: '75009',
    arrondissement: { en: '9th', fr: '9e' },
    lat: 48.882268,
    lng: 2.346786,
    metro: { name: 'Anvers', lines: '2', minutes: 3 },
    // Hours to confirm.
    hours: { label: { en: '7am–10pm, every day', fr: '7h–22h, tous les jours' }, schema: 'Mo-Su 07:00-22:00' },
    landmarks: [
      { name: { en: 'Halle Saint-Pierre', fr: 'Halle Saint-Pierre' }, minutes: 5 },
      { name: { en: 'Sacré-Cœur', fr: 'Sacré-Cœur' }, minutes: 10 },
      { name: { en: 'Place du Tertre', fr: 'Place du Tertre' }, minutes: 11 },
      { name: { en: 'Gare du Nord', fr: 'Gare du Nord' }, minutes: 10 },
    ],
    intro: {
      en: 'A locker at the foot of Montmartre, 3 minutes from Anvers metro. Leave your suitcase and climb to the Sacré-Cœur and the Place du Tertre without dragging it up the steps.',
      fr: 'Un casier au pied de Montmartre, à 3 minutes du métro Anvers. Laissez votre valise et montez au Sacré-Cœur et à la place du Tertre sans la traîner dans les escaliers.',
    },
    faq: [
      {
        q: { en: 'How far is it from the Sacré-Cœur?', fr: 'À quelle distance du Sacré-Cœur ?' },
        a: {
          en: 'About 10 minutes on foot, up the steps from Square Louise-Michel. Anvers (line 2) and Barbès-Rochechouart (lines 2 and 4) are both nearby.',
          fr: 'Environ 10 minutes à pied, par les escaliers du square Louise-Michel. Les métros Anvers (ligne 2) et Barbès-Rochechouart (lignes 2 et 4) sont tout proches.',
        },
      },
      {
        q: { en: 'When does it open?', fr: 'Quand ouvre-t-il ?' },
        a: {
          en: 'This locker is coming soon. Meanwhile, our Sentier locker at 67 rue de Cléry is open every day, 7am–10pm.',
          fr: 'Ce casier ouvre bientôt. En attendant, notre casier du Sentier, au 67 rue de Cléry, est ouvert tous les jours de 7h à 22h.',
        },
      },
    ],
  },
  {
    slug: 'tour-eiffel',
    status: 'soon',
    area: { en: 'Eiffel Tower', fr: 'Tour Eiffel' },
    host: 'Speed Queen',
    street: '8 rue Clodion',
    postcode: '75015',
    arrondissement: { en: '15th', fr: '15e' },
    lat: 48.851371,
    lng: 2.292767,
    metro: { name: 'Dupleix', lines: '6', minutes: 2 },
    // Laundromat hours found in directories (7:30am–10:30pm), to confirm.
    hours: { label: { en: '7:30am–10:30pm, every day', fr: '7h30–22h30, tous les jours' }, schema: 'Mo-Su 07:30-22:30' },
    landmarks: [
      { name: { en: 'Champ-de-Mars', fr: 'Champ-de-Mars' }, minutes: 10 },
      { name: { en: 'Eiffel Tower', fr: 'Tour Eiffel' }, minutes: 13 },
      { name: { en: 'Beaugrenelle', fr: 'Beaugrenelle' }, minutes: 14 },
      { name: { en: 'Trocadéro', fr: 'Trocadéro' }, minutes: 19 },
    ],
    intro: {
      en: 'A locker 13 minutes on foot from the Eiffel Tower, next to Dupleix metro. Drop your suitcase, then walk the Champ-de-Mars and cross to the Trocadéro without carrying a thing.',
      fr: 'Un casier à 13 minutes à pied de la tour Eiffel, à côté du métro Dupleix. Déposez votre valise, puis traversez le Champ-de-Mars jusqu’au Trocadéro sans rien porter.',
    },
    faq: [
      {
        q: { en: 'Can I bring luggage into the Eiffel Tower?', fr: 'Peut-on entrer dans la tour Eiffel avec une valise ?' },
        a: {
          en: 'No, large suitcases are not allowed inside the Eiffel Tower. Leave them in the locker, 13 minutes away on foot.',
          fr: 'Non, les grosses valises ne sont pas acceptées dans la tour Eiffel. Laissez-les dans le casier, à 13 minutes à pied.',
        },
      },
      {
        q: { en: 'When does it open?', fr: 'Quand ouvre-t-il ?' },
        a: {
          en: 'This locker is coming soon. Meanwhile, our Sentier locker at 67 rue de Cléry is open every day, 7am–10pm.',
          fr: 'Ce casier ouvre bientôt. En attendant, notre casier du Sentier, au 67 rue de Cléry, est ouvert tous les jours de 7h à 22h.',
        },
      },
    ],
  },
];

export const SITE = 'https://www.consignlocker.com';

/** Page path of a location, per language. */
export function locationPath(lang: Lang, slug: string): string {
  return lang === 'fr' ? `/fr/consigne-bagages/${slug}` : `/luggage-storage/${slug}`;
}

export function directionsUrl(l: Location): string {
  const dest = encodeURIComponent(`${l.street} ${l.postcode} Paris`);
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}`;
}

export function fullAddress(l: Location): string {
  return `${l.street}, ${l.postcode} Paris`;
}

export const openLocations = () => LOCATIONS.filter((l) => l.status === 'open');
