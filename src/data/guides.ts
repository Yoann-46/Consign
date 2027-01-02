/**
 * Long-form content for the location pages that have been written by hand.
 * A location listed here gets its own access, steps, size table, photo slots
 * and FAQ, instead of the generic blocks. Photos go in `photos` (files in
 * /public/photos); an empty slot is not rendered.
 */
import type { Lang } from './locations';

type T = Record<Lang, string>;

export interface Guide {
  /** Page <title>, written for search. */
  title: T;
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
      "en": "Looking for luggage storage near Gare de l’Est in Paris? Our left luggage lockers are inside a laundromat at 4 rue du Château-Landon, 5 minutes away. No need to book. Drop in between 7am and 10pm, pay by card at the machine and leave your bags for as long as you need.",
      "fr": "Notre consigne à bagages est dans une laverie, au 4 rue du Château-Landon, à 5 minutes de la gare de l’Est. Pas besoin de réserver : passez entre 7h et 22h, payez par carte sur la machine et laissez vos valises le temps qu’il vous faut."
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
    ],
    "title": {
      "en": "Luggage Storage Lockers Gare de l’Est, Paris | Consign",
      "fr": "Consigne à bagages Gare de l’Est, Paris | Consign"
    }
  },
  "quartier-latin": {
    "intro": {
      "en": "This is our luggage storage in the Latin Quarter, Paris: lockers inside a laundromat at 84 rue Claude-Bernard, between Val-de-Grâce and rue Mouffetard. Checked out, but your train or flight isn’t until tonight? Leave your suitcases here and enjoy the day. You pay by card on the spot, no booking.",
      "fr": "Notre consigne à bagages du Quartier latin est dans une laverie au 84 rue Claude-Bernard, entre le Val-de-Grâce et la rue Mouffetard. Vous avez rendu la chambre et votre train ou votre avion est ce soir ? Laissez les valises ici et profitez de la journée. On paie par carte sur place, sans réserver."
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
    ],
    "title": {
      "en": "Luggage Storage Lockers Latin Quarter, Paris | Consign",
      "fr": "Consigne à bagages Quartier latin, Paris | Consign"
    }
  },
  "sentier": {
    "title": {
      "en": "Luggage Storage Lockers Sentier, Paris | Consign",
      "fr": "Consigne à bagages Sentier, Paris | Consign"
    },
    "intro": {
      "en": "Consign offers luggage storage in Sentier, central Paris. The lockers are at 67 rue de Cléry, inside a laundromat between rue Montorgueil and the Grands Boulevards. Drop your suitcases and go exploring, the Louvre is a 19-minute walk.",
      "fr": "Notre consigne à bagages du Sentier est au 67 rue de Cléry, dans une laverie entre la rue Montorgueil et les Grands Boulevards. Laissez vos valises et partez visiter, le Louvre est à 19 minutes à pied."
    },
    "access": [
      {
        "from": {
          "en": "From Sentier metro",
          "fr": "Du métro Sentier"
        },
        "detail": {
          "en": "(line 3, 5 min): follow rue de Cléry.",
          "fr": "(ligne 3, 5 min) : suivez la rue de Cléry."
        }
      }
    ],
    "nearby": [
      {
        "en": "The Louvre, 19 minutes.",
        "fr": "Le Louvre, à 19 minutes."
      },
      {
        "en": "Châtelet, 21 minutes.",
        "fr": "Châtelet, à 21 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How do I get there by metro?",
          "fr": "Comment venir en métro ?"
        },
        "a": {
          "en": "Get off at Sentier, line 3. Bonne Nouvelle, on lines 8 and 9, is close too.",
          "fr": "Descendez à Sentier, ligne 3. Bonne Nouvelle, sur les lignes 8 et 9, est aussi tout près."
        }
      },
      {
        "q": {
          "en": "Is it handy before a train?",
          "fr": "C’est pratique avant un train ?"
        },
        "a": {
          "en": "Yes. Gare du Nord and Gare de l’Est are about 10 minutes away by metro, Saint-Lazare about 15.",
          "fr": "Oui. La gare du Nord et la gare de l’Est sont à une dizaine de minutes en métro, Saint-Lazare à un quart d’heure."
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
      }
    ]
  },
  "montmartre": {
    "title": {
      "en": "Luggage Storage Lockers Montmartre, Paris | Consign",
      "fr": "Consigne à bagages Montmartre, Paris | Consign"
    },
    "intro": {
      "en": "Our luggage storage in Montmartre, Paris, is at the bottom of the hill, 4 minutes from Anvers metro. These are self-service lockers for your bags. You don’t want to haul a suitcase up the Sacré-Cœur steps. Leave it in a locker and take your time.",
      "fr": "Notre consigne à bagages de Montmartre est au pied de la butte, à 4 minutes du métro Anvers. Les escaliers du Sacré-Cœur avec une valise, on ne vous le souhaite pas. Laissez-la dans un casier et montez tranquillement."
    },
    "access": [
      {
        "from": {
          "en": "From Anvers metro",
          "fr": "Du métro Anvers"
        },
        "detail": {
          "en": "(line 2, 4 min): go along rue de Dunkerque.",
          "fr": "(ligne 2, 4 min) : passez par la rue de Dunkerque."
        }
      },
      {
        "from": {
          "en": "From Gare du Nord",
          "fr": "De la gare du Nord"
        },
        "detail": {
          "en": "(12 min): follow rue de Dunkerque.",
          "fr": "(12 min) : suivez la rue de Dunkerque."
        }
      }
    ],
    "nearby": [
      {
        "en": "The Sacré-Cœur, 13 minutes.",
        "fr": "Le Sacré-Cœur, à 13 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How far is the Sacré-Cœur?",
          "fr": "À quelle distance du Sacré-Cœur ?"
        },
        "a": {
          "en": "About 13 minutes on foot, and it’s uphill.",
          "fr": "Environ 13 minutes à pied, et ça monte."
        }
      },
      {
        "q": {
          "en": "Is it close to Gare du Nord?",
          "fr": "C’est proche de la gare du Nord ?"
        },
        "a": {
          "en": "Yes, 12 minutes’ walk. Handy after the Eurostar or before the RER B to the airport.",
          "fr": "Oui, 12 minutes à pied. Pratique après l’Eurostar ou avant le RER B pour l’aéroport."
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
      }
    ]
  },
  "tour-eiffel": {
    "title": {
      "en": "Luggage Storage near the Eiffel Tower, Paris | Consign",
      "fr": "Consigne à bagages Tour Eiffel, Paris | Consign"
    },
    "intro": {
      "en": "For luggage storage near the Eiffel Tower, come to 29 rue Augereau, a quiet Paris street by rue Cler. Our lockers are inside a laundromat. Suitcases aren’t allowed in the Eiffel Tower. Drop yours here, 10 minutes’ walk away.",
      "fr": "Notre consigne à bagages près de la tour Eiffel est au 29 rue Augereau, une rue calme à côté de la rue Cler. Les valises ne sont pas autorisées dans la tour Eiffel. Déposez la vôtre ici, à 10 minutes à pied."
    },
    "access": [
      {
        "from": {
          "en": "From École Militaire metro",
          "fr": "Du métro École Militaire"
        },
        "detail": {
          "en": "(line 8, 6 min): take avenue de La Bourdonnais.",
          "fr": "(ligne 8, 6 min) : prenez l’avenue de La Bourdonnais."
        }
      }
    ],
    "nearby": [
      {
        "en": "The Eiffel Tower, 10 minutes.",
        "fr": "La tour Eiffel, à 10 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Can I take a suitcase up the Eiffel Tower?",
          "fr": "Peut-on monter à la tour Eiffel avec une valise ?"
        },
        "a": {
          "en": "No, suitcases of any size are turned away. Leave it in a locker before you go.",
          "fr": "Non, aucune valise n’est autorisée, quelle que soit sa taille. Laissez-la dans un casier avant d’y aller."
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
      }
    ]
  },
  "bastille": {
    "title": {
      "en": "Luggage Storage Lockers Bastille, Paris | Consign",
      "fr": "Consigne à bagages Bastille, Paris | Consign"
    },
    "intro": {
      "en": "Luggage storage near Bastille, Paris: our lockers are at 49 rue Sedaine, 10 minutes from the square. The neighbourhood is better without a backpack: bars on rue de la Roquette at night, a walk to the Marais in the afternoon.",
      "fr": "Notre consigne à bagages de Bastille est au 49 rue Sedaine, à 10 minutes de la place. Le quartier se visite mieux sans sac : les bars de la rue de la Roquette le soir, le Marais à pied l’après-midi."
    },
    "access": [
      {
        "from": {
          "en": "From Bréguet-Sabin metro",
          "fr": "Du métro Bréguet-Sabin"
        },
        "detail": {
          "en": "(line 5, 6 min): go via rue Boulle or rue Sedaine.",
          "fr": "(ligne 5, 6 min) : passez par la rue Boulle ou la rue Sedaine."
        }
      }
    ],
    "nearby": [
      {
        "en": "Place de la Bastille, 10 minutes.",
        "fr": "La place de la Bastille, à 10 minutes."
      },
      {
        "en": "Gare de Lyon, 24 minutes.",
        "fr": "La gare de Lyon, à 24 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "Which metro should I take?",
          "fr": "Quel métro prendre ?"
        },
        "a": {
          "en": "Bréguet-Sabin, line 5. Voltaire, on line 9, isn’t far either.",
          "fr": "Bréguet-Sabin, ligne 5. Voltaire, ligne 9, n’est pas loin non plus."
        }
      },
      {
        "q": {
          "en": "I’ve got a train from Gare de Lyon. Is that doable?",
          "fr": "J’ai un train gare de Lyon, c’est jouable ?"
        },
        "a": {
          "en": "Yes. It’s 24 minutes on foot, or take the metro from Bastille.",
          "fr": "Oui. Comptez 24 minutes à pied, ou prenez le métro depuis Bastille."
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
      }
    ]
  },
  "mouffetard": {
    "title": {
      "en": "Luggage Storage Lockers Mouffetard, Paris | Consign",
      "fr": "Consigne à bagages Mouffetard, Paris | Consign"
    },
    "intro": {
      "en": "We have luggage storage lockers near rue Mouffetard in Paris, at 18 rue Ortolan, two minutes from Place Monge. Do the market, walk up to the Panthéon or wander round the Jardin des Plantes with nothing to carry.",
      "fr": "Notre consigne à bagages de Mouffetard est au 18 rue Ortolan, à deux minutes de la place Monge. Vous pouvez faire le marché, monter au Panthéon ou traîner au Jardin des Plantes sans rien porter."
    },
    "access": [
      {
        "from": {
          "en": "From Place Monge metro",
          "fr": "Du métro Place Monge"
        },
        "detail": {
          "en": "(line 7, 2 min): cross the square and take rue Ortolan.",
          "fr": "(ligne 7, 2 min) : traversez la place et prenez la rue Ortolan."
        }
      }
    ],
    "nearby": [
      {
        "en": "Jardin des Plantes, 6 minutes.",
        "fr": "Le Jardin des Plantes, à 6 minutes."
      },
      {
        "en": "The Panthéon, 10 minutes.",
        "fr": "Le Panthéon, à 10 minutes."
      }
    ],
    "faq": [
      {
        "q": {
          "en": "How do I get there by metro?",
          "fr": "Comment venir en métro ?"
        },
        "a": {
          "en": "Get off at Place Monge, line 7. The laundromat is 2 minutes away.",
          "fr": "Descendez à Place Monge, ligne 7. La laverie est à 2 minutes."
        }
      },
      {
        "q": {
          "en": "Do you have other lockers around here?",
          "fr": "Vous avez d’autres casiers près d’ici ?"
        },
        "a": {
          "en": "Yes, at 84 rue Claude-Bernard, 7 minutes on foot.",
          "fr": "Oui, au 84 rue Claude-Bernard, à 7 minutes à pied."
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
      }
    ]
  }
};
