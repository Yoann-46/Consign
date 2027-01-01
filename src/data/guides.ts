/**
 * Long-form content for the location pages that have been written by hand.
 * A location listed here gets its own access, steps, size table, photo slots
 * and FAQ, instead of the generic blocks. Photos go in `photos` (files in
 * /public/photos); an empty slot is not rendered.
 */
import type { Lang } from './locations';

type T = Record<Lang, string>;

export interface Guide {
  intro: T;
  /** Temporary announcement, hidden after `until` (YYYY-MM-DD). */
  notice?: { until: string; title: T; text: T };
  access: { from: T; detail: T }[];
  nearby?: T[];
  faq: { q: T; a: T }[];
  photos?: { front?: string; machine?: string; locker?: string };
}

export const STEPS: Record<Lang, string[]> = {
  "en": [
    "At the machine, pick a locker size and how long you need it.",
    "Pay by card. The locker opens.",
    "Put your bags in and shut the door.",
    "We email you a QR code. Hang on to it, because it’s what opens your locker again."
  ],
  "fr": [
    "Sur la machine, choisissez la taille du casier et la durée.",
    "Payez par carte. Le casier s’ouvre.",
    "Rangez vos bagages et fermez la porte.",
    "Vous recevez un QR code par e-mail. Gardez-le : c’est lui qui rouvre le casier."
  ]
};

export const GUIDES: Record<string, Guide> = {
  "gare-de-l-est": {
    "intro": {
      "en": "Our lockers are inside a laundromat at 4 rue du Château-Landon, 5 minutes from Gare de l’Est. No need to book. Drop in between 7am and 10pm, pay by card at the machine and leave your bags for as long as you need.",
      "fr": "Nos casiers sont dans une laverie, au 4 rue du Château-Landon, à 5 minutes de la gare de l’Est. Pas besoin de réserver : passez entre 7h et 22h, payez par carte sur la machine et laissez vos valises le temps qu’il vous faut."
    },
    "notice": {
      "until": "2027-02-22",
      "title": {
        "en": "Station lockers closed in February 2027",
        "fr": "En février 2027, les consignes de la gare ferment"
      },
      "text": {
        "en": "SNCF, the French railway company, says the lockers at Gare de l’Est will be closed for three weeks from 1 February. Ours stay open every day, 5 minutes’ walk away. Up to 4 hours costs €9 for a Medium locker and €10 for a Large one.",
        "fr": "La SNCF annonce que les consignes de la gare de l’Est seront fermées trois semaines à partir du 1er février. Les nôtres restent ouvertes tous les jours, à 5 minutes à pied. Pour 4 heures, comptez 9 € en casier Moyen et 10 € en casier Grand."
      }
    },
    "access": [
      {
        "from": {
          "en": "From Gare de l’Est",
          "fr": "De la gare de l’Est"
        },
        "detail": {
          "en": "(5 min): walk up rue du Faubourg-Saint-Martin to Château-Landon metro station, then take rue du Château-Landon.",
          "fr": "(5 min) : remontez la rue du Faubourg-Saint-Martin jusqu’au métro Château-Landon, puis prenez la rue du Château-Landon."
        }
      },
      {
        "from": {
          "en": "From Gare du Nord",
          "fr": "De la gare du Nord"
        },
        "detail": {
          "en": "(8 min): follow rue de Dunkerque, then rue La Fayette.",
          "fr": "(8 min) : suivez la rue de Dunkerque, puis la rue La Fayette."
        }
      },
      {
        "from": {
          "en": "By metro",
          "fr": "En métro"
        },
        "detail": {
          "en": ": get off at Château-Landon (line 7). It’s 2 minutes from there.",
          "fr": " : descendez à Château-Landon (ligne 7), c’est à 2 minutes."
        }
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Is it far from the stations?",
          "fr": "C’est loin des gares ?"
        },
        "a": {
          "en": "It’s 5 minutes from Gare de l’Est and 8 from Gare du Nord, where you catch the Eurostar or the RER B to Charles de Gaulle airport.",
          "fr": "Comptez 5 minutes depuis la gare de l’Est et 8 minutes depuis la gare du Nord, d’où partent l’Eurostar et le RER B pour l’aéroport Charles-de-Gaulle."
        }
      },
      {
        "q": {
          "en": "I’ve got an evening train. Will that work?",
          "fr": "J’ai un train le soir, ça marche ?"
        },
        "a": {
          "en": "Yes, as long as you pick up your bags before 10pm. The laundromat closes then and opens again at 7am.",
          "fr": "Oui, tant que vous récupérez vos bagages avant 22h. La laverie ferme à cette heure-là et rouvre à 7h."
        }
      },
      {
        "q": {
          "en": "Can I grab something during the day?",
          "fr": "Je peux reprendre une affaire en cours de journée ?"
        },
        "a": {
          "en": "Of course. Scan your QR code, take what you need and shut the door again, as often as you like.",
          "fr": "Bien sûr. Scannez votre QR code, prenez ce qu’il vous faut et refermez, autant de fois que vous voulez."
        }
      },
      {
        "q": {
          "en": "What if I’m late?",
          "fr": "Et si je suis en retard ?"
        },
        "a": {
          "en": "Your bags stay in the locker. After 4 hours you move to the day rate, and we charge the difference to the same card.",
          "fr": "Vos bagages restent dans le casier. Au-delà de 4 heures, on passe au tarif journée et la différence est débitée sur la même carte."
        }
      }
    ]
  },
  "quartier-latin": {
    "intro": {
      "en": "Our lockers are inside a laundromat at 84 rue Claude-Bernard, between Val-de-Grâce and rue Mouffetard. Checked out, but your train or flight isn’t until tonight? Leave your suitcases here and enjoy the day. You pay by card on the spot, no booking.",
      "fr": "Nos casiers sont dans une laverie au 84 rue Claude-Bernard, entre le Val-de-Grâce et la rue Mouffetard. Vous avez rendu la chambre et votre train ou votre avion est ce soir ? Laissez les valises ici et profitez de la journée. On paie par carte sur place, sans réserver."
    },
    "access": [
      {
        "from": {
          "en": "From Censier-Daubenton metro",
          "fr": "Du métro Censier-Daubenton"
        },
        "detail": {
          "en": "(line 7, 9 min): take rue de l’Arbalète, then rue Claude-Bernard.",
          "fr": "(ligne 7, 9 min) : prenez la rue de l’Arbalète, puis la rue Claude-Bernard."
        }
      },
      {
        "from": {
          "en": "From Port-Royal on the RER B",
          "fr": "Du RER B Port-Royal"
        },
        "detail": {
          "en": "(11 min): go via rue Pierre-Nicole and rue des Feuillantines. The RER B runs to Charles de Gaulle and, with the Orlyval shuttle train, to Orly.",
          "fr": "(11 min) : passez par la rue Pierre-Nicole et la rue des Feuillantines. Le RER B va à Charles-de-Gaulle et, avec l’Orlyval, à Orly."
        }
      }
    ],
    "nearby": [
      {
        "en": "Rue Mouffetard and its food shops, 6 minutes.",
        "fr": "La rue Mouffetard et ses commerces, à 6 minutes."
      },
      {
        "en": "The Panthéon, 10 minutes.",
        "fr": "Le Panthéon, à 10 minutes."
      },
      {
        "en": "The Luxembourg Gardens, 11 minutes.",
        "fr": "Le jardin du Luxembourg, à 11 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Can I leave my bags after check-out?",
          "fr": "Je peux laisser mes bagages après le check-out ?"
        },
        "a": {
          "en": "Yes, the laundromat is open every day from 7am to 10pm. With the day rate, the locker is yours for 24 hours.",
          "fr": "Oui, la laverie est ouverte tous les jours de 7h à 22h. À la journée, le casier est à vous pendant 24 heures."
        }
      },
      {
        "q": {
          "en": "Can I grab something during the day?",
          "fr": "Je peux reprendre une affaire en cours de journée ?"
        },
        "a": {
          "en": "Of course. Scan your QR code, take what you need and shut the door again, as often as you like.",
          "fr": "Bien sûr. Scannez votre QR code, prenez ce qu’il vous faut et refermez, autant de fois que vous voulez."
        }
      },
      {
        "q": {
          "en": "Do you have other lockers around here?",
          "fr": "Vous avez d’autres casiers près d’ici ?"
        },
        "a": {
          "en": "Yes, at 18 rue Ortolan near rue Mouffetard, 7 minutes on foot.",
          "fr": "Oui, au 18 rue Ortolan, côté Mouffetard, à 7 minutes à pied."
        }
      }
    ]
  }
};
