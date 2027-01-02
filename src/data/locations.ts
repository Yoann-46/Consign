/**
 * Single source of truth for every Consign location.
 *
 * Adding a location = adding one entry here. Its pages
 * (/luggage-storage/<slug> and /fr/consigne-bagages/<slug>), its map pin,
 * its list card, the sitemap, llms.txt and the structured data all follow.
 *
 * status
 *   'open' : installed, the locker is in service. Without a storageId the
 *            page shows "Open" with the hours instead of a live count.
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
  /**
   * BION storage id, for the back-office sales only. Unlike storageId it does
   * not turn on the public live count (that storage is not readable by
   * /api/lockers yet). Keep in sync with STORAGES in api/admin/.
   */
  ordersStorageId?: string;
  /** Google Business Profile, once it exists. */
  google?: { placeUrl: string };
  landmarks: Landmark[];
  /** One or two sentences that make the page specific to the area. */
  intro: T;
  /** Area-specific questions, shown on the page and as FAQPage data. */
  faq: { q: T; a: T }[];
}

const HOURS_7_22: T = { en: '7am–10pm, every day', fr: '7h–22h, tous les jours' };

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
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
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
    status: 'open',
    area: { en: 'Gare de l’Est', fr: 'Gare de l’Est' },
    host: 'Label A Château Landon',
    street: '4 rue du Château-Landon',
    postcode: '75010',
    arrondissement: { en: '10th', fr: '10e' },
    lat: 48.8796254,
    lng: 2.3625725,
    metro: { name: 'Château-Landon', lines: '7', minutes: 2 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    ordersStorageId: '646',
    landmarks: [
      { name: { en: 'Gare de l’Est', fr: 'Gare de l’Est' }, minutes: 5 },
      { name: { en: 'Gare du Nord', fr: 'Gare du Nord' }, minutes: 8 },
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
          en: 'About 6 minutes on foot from Gare de l’Est and 9 minutes from Gare du Nord (Eurostar, RER B to the airport).',
          fr: 'Environ 6 minutes à pied de la gare de l’Est et 9 minutes de la gare du Nord (Eurostar, RER B pour l’aéroport).',
        },
      },
      {
        q: { en: 'Can I leave my bags here before a night train?', fr: 'Puis-je laisser mes bagages avant un train du soir ?' },
        a: {
          en: 'Yes, as long as you collect them before 10pm, when the laundromat closes. It opens again at 7am.',
          fr: 'Oui, à condition de les récupérer avant 22h, heure de fermeture de la laverie. Elle rouvre à 7h.',
        },
      },
    ],
  },
  {
    slug: 'montmartre',
    status: 'open',
    area: { en: 'Montmartre', fr: 'Montmartre' },
    host: 'Point Laverie Service',
    street: '80 rue Marguerite-de-Rochechouart',
    postcode: '75009',
    arrondissement: { en: '9th', fr: '9e' },
    lat: 48.8822904,
    lng: 2.3468229,
    metro: { name: 'Anvers', lines: '2', minutes: 3 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    ordersStorageId: '662',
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
        q: { en: 'Is it close to Gare du Nord?', fr: 'Est-ce proche de la gare du Nord ?' },
        a: {
          en: 'Yes, about 10 minutes on foot. Handy after a Eurostar arrival or before the RER B to the airport.',
          fr: 'Oui, environ 10 minutes à pied. Pratique en arrivant de l’Eurostar ou avant le RER B pour l’aéroport.',
        },
      },
    ],
  },
  {
    slug: 'tour-eiffel',
    status: 'open',
    area: { en: 'Eiffel Tower', fr: 'Tour Eiffel' },
    host: 'Lav’ Club',
    street: '29 rue Augereau',
    postcode: '75007',
    arrondissement: { en: '7th', fr: '7e' },
    lat: 48.8565553,
    lng: 2.3026658,
    metro: { name: 'École Militaire', lines: '8', minutes: 6 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    landmarks: [
      { name: { en: 'Rue Cler', fr: 'Rue Cler' }, minutes: 4 },
      { name: { en: 'Champ-de-Mars', fr: 'Champ-de-Mars' }, minutes: 5 },
      { name: { en: 'Eiffel Tower', fr: 'Tour Eiffel' }, minutes: 10 },
      { name: { en: 'Les Invalides', fr: 'Les Invalides' }, minutes: 12 },
    ],
    intro: {
      en: 'A locker 10 minutes on foot from the Eiffel Tower, in a quiet street off Rue Cler. Drop your suitcase, then walk the Champ-de-Mars and cross to the Trocadéro without carrying a thing.',
      fr: 'Un casier à 10 minutes à pied de la tour Eiffel, dans une rue calme près de la rue Cler. Déposez votre valise, puis traversez le Champ-de-Mars jusqu’au Trocadéro sans rien porter.',
    },
    faq: [
      {
        q: { en: 'Can I bring luggage into the Eiffel Tower?', fr: 'Peut-on entrer dans la tour Eiffel avec une valise ?' },
        a: {
          en: 'No, suitcases of any size are not allowed inside the Eiffel Tower. Leave yours in the locker, about 10 minutes away on foot.',
          fr: 'Non, aucune valise n’est autorisée dans la tour Eiffel, quelle que soit sa taille. Laissez la vôtre dans le casier, à environ 10 minutes à pied.',
        },
      },
      {
        q: { en: 'How do I get there?', fr: 'Comment venir ?' },
        a: {
          en: 'École Militaire (line 8) is about 6 minutes on foot, La Tour-Maubourg (line 8) about 7. RER C Pont de l’Alma is around 8 minutes away.',
          fr: 'Le métro École Militaire (ligne 8) est à environ 6 minutes à pied, La Tour-Maubourg (ligne 8) à 7 minutes. Le RER C Pont de l’Alma est à 8 minutes environ.',
        },
      },
    ],
  },
  {
    slug: 'bastille',
    status: 'open',
    area: { en: 'Bastille', fr: 'Bastille' },
    host: 'Laverie Sedaine',
    street: '49 rue Sedaine',
    postcode: '75011',
    arrondissement: { en: '11th', fr: '11e' },
    lat: 48.8572374,
    lng: 2.3751549,
    metro: { name: 'Bréguet-Sabin', lines: '5', minutes: 3 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    landmarks: [
      { name: { en: 'Rue de la Roquette', fr: 'Rue de la Roquette' }, minutes: 3 },
      { name: { en: 'Place de la Bastille', fr: 'Place de la Bastille' }, minutes: 8 },
      { name: { en: 'Place des Vosges', fr: 'Place des Vosges' }, minutes: 14 },
      { name: { en: 'Gare de Lyon', fr: 'Gare de Lyon' }, minutes: 20 },
    ],
    intro: {
      en: 'A locker between Bastille and Voltaire, in the lively 11th. Leave your bags and enjoy the bars of Rue de la Roquette or walk to the Marais hands free.',
      fr: 'Un casier entre Bastille et Voltaire, dans le 11e animé. Laissez vos bagages et profitez des bars de la rue de la Roquette ou filez à pied vers le Marais, les mains libres.',
    },
    faq: [
      {
        q: { en: 'How do I get there from the metro?', fr: 'Comment venir depuis le métro ?' },
        a: {
          en: 'Bréguet-Sabin (line 5) is about 3 minutes on foot, Voltaire (line 9) about 5. Bastille (lines 1, 5 and 8) is around 8 minutes away.',
          fr: 'Le métro Bréguet-Sabin (ligne 5) est à environ 3 minutes à pied, Voltaire (ligne 9) à 5 minutes. Bastille (lignes 1, 5 et 8) est à 8 minutes environ.',
        },
      },
      {
        q: { en: 'Is it practical before a train at Gare de Lyon?', fr: 'Est-ce pratique avant un train à la gare de Lyon ?' },
        a: {
          en: 'Yes. Gare de Lyon is about 10 minutes away by metro (line 5 then line 1 from Bastille), or 20 minutes on foot.',
          fr: 'Oui. La gare de Lyon est à environ 10 minutes en métro (ligne 5 puis ligne 1 depuis Bastille), ou 20 minutes à pied.',
        },
      },
    ],
  },
  {
    slug: 'mouffetard',
    status: 'open',
    area: { en: 'Mouffetard', fr: 'Mouffetard' },
    host: 'Lav’Club Ortolan',
    street: '18 rue Ortolan',
    postcode: '75005',
    arrondissement: { en: '5th', fr: '5e' },
    lat: 48.8432773,
    lng: 2.3499156,
    metro: { name: 'Place Monge', lines: '7', minutes: 3 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    ordersStorageId: '648',
    landmarks: [
      { name: { en: 'Rue Mouffetard', fr: 'Rue Mouffetard' }, minutes: 2 },
      { name: { en: 'Panthéon', fr: 'Panthéon' }, minutes: 8 },
      { name: { en: 'Jardin des Plantes', fr: 'Jardin des Plantes' }, minutes: 8 },
      { name: { en: 'Jardin du Luxembourg', fr: 'Jardin du Luxembourg' }, minutes: 15 },
    ],
    intro: {
      en: 'A locker just off Rue Mouffetard, in the heart of the Latin Quarter. Leave your bags and wander from the market street to the Panthéon and the Jardin des Plantes.',
      fr: 'Un casier à deux pas de la rue Mouffetard, au cœur du Quartier latin. Laissez vos bagages et flânez de la rue commerçante jusqu’au Panthéon et au Jardin des Plantes.',
    },
    faq: [
      {
        q: { en: 'How do I get there from the metro?', fr: 'Comment venir depuis le métro ?' },
        a: {
          en: 'Get off at Place Monge (line 7): the laundromat at 18 rue Ortolan is about 3 minutes on foot.',
          fr: 'Descendez à Place Monge (ligne 7) : la laverie du 18 rue Ortolan est à environ 3 minutes à pied.',
        },
      },
      {
        q: { en: 'Is there another locker nearby?', fr: 'Y a-t-il un autre casier à proximité ?' },
        a: {
          en: 'Yes, our Latin Quarter locker at 84 rue Claude-Bernard is about 7 minutes away on foot.',
          fr: 'Oui, notre casier du Quartier latin, au 84 rue Claude-Bernard, est à environ 7 minutes à pied.',
        },
      },
    ],
  },
  {
    slug: 'quartier-latin',
    status: 'open',
    area: { en: 'Latin Quarter', fr: 'Quartier latin' },
    host: 'Lav’Club Claude Bernard',
    street: '84 rue Claude-Bernard',
    postcode: '75005',
    arrondissement: { en: '5th', fr: '5e' },
    lat: 48.8410204,
    lng: 2.3446558,
    metro: { name: 'Censier-Daubenton', lines: '7', minutes: 9 },
    hours: { label: HOURS_7_22, schema: 'Mo-Su 07:00-22:00' },
    ordersStorageId: '645',
    landmarks: [
      { name: { en: 'Val-de-Grâce', fr: 'Val-de-Grâce' }, minutes: 5 },
      { name: { en: 'Rue Mouffetard', fr: 'Rue Mouffetard' }, minutes: 6 },
      { name: { en: 'Panthéon', fr: 'Panthéon' }, minutes: 10 },
      { name: { en: 'Jardin du Luxembourg', fr: 'Jardin du Luxembourg' }, minutes: 11 },
    ],
    intro: {
      en: 'A locker in the Latin Quarter, between the Val-de-Grâce and Rue Mouffetard. Leave your bags and head to the Panthéon or the Jardin du Luxembourg hands free.',
      fr: 'Un casier dans le Quartier latin, entre le Val-de-Grâce et la rue Mouffetard. Laissez vos bagages et partez vers le Panthéon ou le jardin du Luxembourg, les mains libres.',
    },
    faq: [
      {
        q: { en: 'How do I get there?', fr: 'Comment venir ?' },
        a: {
          en: 'Censier-Daubenton (line 7) is about 7 minutes on foot. RER B Port-Royal, which runs to Charles de Gaulle and Orly airports, is about 7 minutes away too.',
          fr: 'Le métro Censier-Daubenton (ligne 7) est à environ 7 minutes à pied. Le RER B Port-Royal, qui dessert les aéroports Charles-de-Gaulle et Orly, est aussi à 7 minutes environ.',
        },
      },
      {
        q: { en: 'Is there another locker nearby?', fr: 'Y a-t-il un autre casier à proximité ?' },
        a: {
          en: 'Yes, our Mouffetard locker at 18 rue Ortolan is about 7 minutes away on foot.',
          fr: 'Oui, notre casier Mouffetard, au 18 rue Ortolan, est à environ 7 minutes à pied.',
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
