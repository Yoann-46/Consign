/**
 * i18n dictionaries.
 * EN is the default locale (served at /), FR at /fr/.
 * Add new keys here, then they're typed everywhere via the t() helper.
 */

export const languages = {
  en: 'EN',
  fr: 'FR',
} as const;

export const defaultLang = 'en';

export const ui = {
  en: {
    // Meta
    'meta.title': 'Consign | Luggage Storage in Paris',
    'meta.description': "Luggage storage lockers across Paris, inside self-service laundromats near stations and sights. Open 7am–10pm. Medium locker from €9 for up to 4 hours, pay by card. No app, no booking, no queue.",

    // Nav
    'nav.how': 'How it works',
    'nav.pricing': 'Pricing',
    'nav.locations': 'Locations',

    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': "Find a locker",
    'cta.directions': 'Directions',
    'cta.seeLocker': "See the lockers",
    'card.title': 'The locker',
    'card.where': 'Inside a self-service laundromat',
    'card.metro': 'Sentier, line 3 · 2 min walk',
    'card.hours': '7am–10pm, every day',
    'card.prices': 'Prices',
    'card.size': 'Size',
    'card.half': "Half-day · 4 h",
    'card.day': "Day · 24 h",
    'card.medium': 'Medium',
    'card.large': 'Large',
    'card.pay': 'Pay by card at the machine · Visa, Mastercard, Amex · no cash',
    'card.allPrices': 'Full pricing',
    'card.help': 'Need help?',
    'card.call': 'Call',
    'card.live.loading': 'Checking free lockers…',
    'card.live.free': '{n} lockers free right now',
    'card.live.free1': '1 locker free right now',
    'card.live.none': 'All lockers taken right now',
    'card.live.error': 'Check live availability',
    'final.title': 'See you at 67 rue de Cléry.',
    'final.text': 'Sentier, Paris 2e. Open 7am–10pm, every day. Walk in, choose a size, pay by card: 2 minutes.',
    'final.soon': 'Coming later: Le Marais, Latin Quarter, Montmartre, Gare du Nord.',

    // Hero
    'hero.eyebrow': "Paris · 7am–10pm",
    'hero.h1': 'Self-service luggage storage lockers in Paris',
    'hero.title.a': 'We',
    'hero.title.b': 'store,',
    'hero.title.c': 'you',
    'hero.title.d': 'explore.',
    'hero.subtitle': "Leave your bags in a self-service locker, inside a laundromat near the stations and the sights. Pay by card on the spot: no booking, no app.",
    'hero.cta.primary': 'Find a locker',
    'hero.cta.secondary': 'How it works',
    'hero.stat.uptime': '7am–10pm',
    'hero.stat.uptime.label': 'Every day',
    'hero.stat.from': "From €9",
    'hero.stat.from.label': "Medium · 4 h",
    'hero.stat.location': 'By card',
    'hero.stat.location.label': 'Visa · MC · Amex',

    // FAQ
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Good to know.',
    'faq.q1': 'How does it work?',
    'faq.a1': "Come to one of our lockers (each one is inside a self-service laundromat). At the machine, choose a locker size and duration, then pay by card: the locker opens. Drop your bags and close the door. We email you a QR code: scan it at the machine to get your bags back. Open every day, 7am–10pm.",
    'faq.q9': 'Can I open my locker during the rental?',
    'faq.a9': "Yes, as many times as you like. Scan your QR code at the machine to unlock your locker, take or add what you need, then close the door again. Opening and closing it during your rental period is free, within the laundromat’s opening hours.",
    'faq.q2': 'Is my luggage really safe?',
    'faq.a2': 'Yes. Each locker is built like a smart safe: sealed, with tamper detection. Only the QR code emailed to you opens it. The location is monitored.',
    'faq.q3': 'What sizes of luggage fit?',
    'faq.a3': "Two sizes. Medium (45 × 55 × 33 cm): 1 carry-on suitcase. Large (45 × 55 × 85 cm): 1 checked suitcase or up to 3 carry-on suitcases. Your bags must fit without forcing the door.",
    'faq.q4': 'How long can I leave my luggage?',
    'faq.a4': "Choose at the machine: a half-day (up to 4 hours) or a day (24 hours). The maximum rental period is 2 months.",
    'faq.q5': "What if I'm late picking up?",
    'faq.a5': "Your locker stays sealed until you come back. If a half-day goes past 4 hours, it becomes a day and the difference is charged to the same card. If a day goes past 24 hours, one extra day is charged for each new 24-hour period started. The locker can only be reached while the laundromat is open, 7am–10pm.",
    'faq.q6': 'Do I need to book?',
    'faq.a6': "No. No booking and no app: come to the locker whenever it suits you during opening hours, choose a size and a duration at the machine and pay by card. It takes about 2 minutes.",
    'faq.q8': 'Something went wrong. Who do I call?',
    'faq.a8': "Call or WhatsApp us on +33 6 14 01 04 48, or email contact@consignlocker.com.",
    'faq.q7': 'What payment methods do you accept?',
    'faq.a7': 'Card and contactless payment directly at the machine. Visa, Mastercard and Amex accepted. No cash, no app needed.',

    // Reviews
    'reviews.eyebrow': 'Reviews',
    'reviews.title': 'Loved by Paris travelers.',
    'reviews.rating.label': 'on Google',
    'reviews.count': '{n} reviews',
    'reviews.rating.aria': '5 out of 5 stars',
    'reviews.cta': 'See all reviews on Google',
    'reviews.source': 'Google review',
    'reviews.read': 'Read on Google',
    'reviews.prev': 'Previous review',
    'reviews.next': 'Next review',
    'reviews.photo.alt': 'A Consign locker, 67 rue de Cléry',
    'reviews.visited': 'Visited',

    // How it works
    'how.eyebrow': 'How it works',
    'how.title': '4 steps.',
    'how.title.accent': "That's it.",
    'how.lede': 'Everything happens at the machine, in about 2 minutes.',
    'how.step1.title': 'Choose a size',
    'how.step1.desc': "Medium (45 × 55 × 33 cm) for 1 carry-on suitcase, Large (45 × 55 × 85 cm) for 1 checked suitcase or up to 3 carry-ons.",
    'how.step2.title': 'Choose a duration',
    'how.step2.desc': "A half-day (up to 4 hours) or a day (24 hours).",
    'how.step3.title': 'Pay by card',
    'how.step3.desc': 'Visa, Mastercard or Amex, contactless works. Your locker opens: put your bags in and close the door.',
    'how.step4.title': 'Scan to collect',
    'how.step4.desc': "We email you a QR code. Scan it at the machine to reopen your locker, during opening hours (7am–10pm).",
    'photos.title': 'On site',
    'photos.storefront': 'The laundromat at 67 rue de Cléry',
    'photos.machine': 'The machine: choose, pay, scan',
    'photos.locker': 'A Large locker, suitcase inside',

    // Contact page
    'contact.meta.title': "Contact and help | Consign luggage lockers in Paris",
    'contact.meta.description':
      "Questions, lost items, partnership ideas: get in touch with Consign's team.",
    'contact.eyebrow': 'Contact',
    'contact.title': 'Contact and help',
    'contact.subtitle':
      'Questions, lost items, partnership ideas: we read everything and reply within 24 hours.',
    'contact.method.email.label': 'Email',
    'contact.method.email.value': "contact@consignlocker.com",
    'contact.method.email.hint': 'Reply within 24 h',
    'contact.method.whatsapp.label': 'WhatsApp',
    'contact.method.whatsapp.value': '+33 6 14 01 04 48',
    'contact.method.whatsapp.hint': 'For urgent stuff',
    'contact.method.visit.label': 'Our lockers',
    'contact.method.visit.value': '7 laundromats in Paris',
    'contact.method.visit.hint': 'Open 7am–10pm, see the map',
    'contact.form.title': 'Send us a message',
    'contact.form.name': 'Your name',
    'contact.form.email': 'Your email',
    'contact.form.subject': 'Subject',
    'contact.form.subject.general': 'General question',
    'contact.form.subject.support': 'Support / lost item',
    'contact.form.subject.partnership': 'Partnership / business',
    'contact.form.message': 'Your message',
    'contact.form.submit': 'Open my mail to send',
    'contact.form.note':
      'Submitting opens your mail client with everything pre-filled. Nothing leaves your device until you hit send.',

    // Pricing page
    'pricing.meta.title': "Luggage storage prices in Paris | Consign",
    'pricing.meta.description': "Clear luggage storage prices in Paris. Medium and Large lockers, half-day (up to 4 hours) or day (24 hours), all taxes included.",
    'pricing.eyebrow': 'Pricing',
    'pricing.title': "Luggage locker",
    'pricing.title.accent': "prices",
    'pricing.subtitle': 'Choose the locker size and duration that suits your day. No hidden fees, no surprises.',
    'pricing.locker.m': 'Medium locker',
    'pricing.locker.m.dims': '45 × 55 × 33 cm',
    'pricing.locker.m.fit': "1 carry-on suitcase",
    'pricing.locker.l': 'Large locker',
    'pricing.locker.l.dims': '45 × 55 × 85 cm',
    'pricing.locker.l.fit': "1 checked suitcase or up to 3 carry-ons",
    'pricing.slot.half': "Half-day · up to 4 h",
    'pricing.slot.day': "Day · 24 h",
    'pricing.popular': 'Most popular',
    'pricing.note': "Prices include all taxes. Pay by card at the machine, no account needed.",
    'pricing.cta': 'Find a locker',
    'pricing.faq.link': 'Got questions? See the FAQ',

    // Footer
    'footer.tagline': 'Paris, hands free.',
    'footer.rights': 'All rights reserved.',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.cookies': 'Cookie settings',
    'consent.text': 'We’d like to measure visits with Google Analytics to improve the site. Nothing is loaded unless you agree.',
    'consent.more': 'Privacy policy',
    'consent.accept': 'Accept',
    'consent.refuse': 'Refuse',
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.contact': 'Help',
  },
  fr: {
    // Meta
    'meta.title': 'Consign | Consigne à bagages à Paris',
    'meta.description': "Consignes à bagages dans Paris, dans des laveries en libre-service près des gares et des sites touristiques. Ouvert 7h–22h. Casier Moyen dès 9 € jusqu’à 4 h, paiement par carte. Sans appli, sans réservation, sans queue.",

    // Nav
    'nav.how': 'Comment ça marche',
    'nav.pricing': 'Tarifs',
    'nav.locations': 'Emplacements',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.cta': "Trouver un casier",
    'cta.directions': 'Itinéraire',
    'cta.seeLocker': "Voir les casiers",
    'card.title': 'Le casier',
    'card.where': 'Dans une laverie en libre-service',
    'card.metro': 'Sentier, ligne 3 · 2 min à pied',
    'card.hours': '7h–22h, tous les jours',
    'card.prices': 'Tarifs',
    'card.size': 'Taille',
    'card.half': "Demi-journée · 4 h",
    'card.day': "Journée · 24 h",
    'card.medium': 'Moyen',
    'card.large': 'Grand',
    'card.pay': 'Paiement par carte à la machine · Visa, Mastercard, Amex · pas d’espèces',
    'card.allPrices': 'Tous les tarifs',
    'card.help': 'Besoin d’aide ?',
    'card.call': 'Appeler',
    'card.live.loading': 'On compte les casiers libres…',
    'card.live.free': '{n} casiers libres en ce moment',
    'card.live.free1': '1 casier libre en ce moment',
    'card.live.none': 'Tous les casiers sont pris en ce moment',
    'card.live.error': 'Voir la disponibilité en direct',
    'final.title': 'Rendez-vous au 67 rue de Cléry.',
    'final.text': 'Sentier, Paris 2e. Ouvert 7h–22h, tous les jours. Venez, choisissez une taille, payez par carte : 2 minutes.',
    'final.soon': 'Plus tard : Le Marais, Quartier Latin, Montmartre, Gare du Nord.',

    // Hero — slogan stays EN per brand decision
    'hero.eyebrow': "Paris · 7h–22h",
    'hero.h1': 'Consignes à bagages automatiques à Paris',
    'hero.title.a': 'We',
    'hero.title.b': 'store,',
    'hero.title.c': 'you',
    'hero.title.d': 'explore.',
    'hero.subtitle': "Déposez vos valises dans un casier automatique, dans une laverie près des gares et des sites touristiques. Vous payez par carte sur place : sans réservation, sans appli.",
    'hero.cta.primary': 'Trouver un casier',
    'hero.cta.secondary': 'Comment ça marche',
    'hero.stat.uptime': '7h–22h',
    'hero.stat.uptime.label': 'Tous les jours',
    'hero.stat.from': "Dès 9 €",
    'hero.stat.from.label': "Moyen · 4 h",
    'hero.stat.location': 'Par carte',
    'hero.stat.location.label': 'Visa · MC · Amex',

    // FAQ
    'faq.eyebrow': 'FAQ',
    'faq.title': 'Bon à savoir.',
    'faq.q1': 'Comment ça marche ?',
    'faq.a1': "Venez à l’un de nos casiers (chacun est dans une laverie en libre-service). Sur la machine, choisissez la taille du casier et la durée, puis payez par carte : le casier s’ouvre. Déposez vos bagages et fermez la porte. Vous recevez un QR code par e‑mail : scannez-le à la machine pour récupérer vos bagages. Ouvert tous les jours, 7h–22h.",
    'faq.q9': 'Puis-je rouvrir mon casier pendant la location ?',
    'faq.a9': "Oui, autant de fois que vous le souhaitez. Scannez votre QR code à la machine pour déverrouiller votre casier, prenez ou ajoutez ce qu’il vous faut, puis refermez la porte. L’ouverture et la fermeture sont gratuites pendant toute la durée de votre location, aux heures d’ouverture de la laverie.",
    'faq.q2': 'Mes bagages sont-ils vraiment en sécurité ?',
    'faq.a2': "Oui. Chaque casier est conçu comme un coffre-fort connecté : scellé, avec détection de manipulation. Seul le QR code reçu par e‑mail ouvre le vôtre. Le lieu est surveillé.",
    'faq.q3': 'Quelles tailles de bagages acceptez-vous ?',
    'faq.a3': "Deux tailles. Moyen (45 × 55 × 33 cm) : 1 valise cabine. Grand (45 × 55 × 85 cm) : 1 valise soute ou jusqu’à 3 valises cabine. Vos bagages doivent entrer sans forcer la porte.",
    'faq.q4': 'Combien de temps puis-je laisser mes bagages ?',
    'faq.a4': "Vous choisissez à la machine : une demi-journée (jusqu’à 4 heures) ou une journée (24 heures). La durée maximale de location est de 2 mois.",
    'faq.q5': 'Que se passe-t-il si je suis en retard ?',
    'faq.a5': "Votre casier reste fermé jusqu’à votre retour. Si une demi-journée dépasse 4 heures, elle devient une journée et la différence est débitée sur la même carte. Si une journée dépasse 24 heures, une journée supplémentaire est facturée pour chaque nouvelle période de 24 heures entamée. Le casier n’est accessible que pendant l’ouverture de la laverie, 7h–22h.",
    'faq.q6': 'Faut-il réserver ?',
    'faq.a6': "Non. Sans réservation et sans application : venez quand vous voulez pendant les heures d’ouverture, choisissez la taille et la durée sur la machine et payez par carte. Comptez 2 minutes.",
    'faq.q8': 'Un problème ? Qui contacter ?',
    'faq.a8': "Appelez-nous ou écrivez-nous sur WhatsApp au +33 6 14 01 04 48, ou par e‑mail à contact@consignlocker.com.",
    'faq.q7': 'Quels moyens de paiement acceptez-vous ?',
    'faq.a7': "Carte bancaire et paiement sans contact directement sur la machine. Visa, Mastercard et Amex acceptés. Pas d'espèces, pas d'application nécessaire.",

    // Reviews
    'reviews.eyebrow': 'Avis Google',
    'reviews.title': 'Ils ont consigné chez nous.',
    'reviews.rating.label': 'sur Google',
    'reviews.count': '{n} avis',
    'reviews.rating.aria': '5 étoiles sur 5',
    'reviews.cta': 'Voir tous les avis sur Google',
    'reviews.source': 'Avis Google',
    'reviews.read': 'Lire sur Google',
    'reviews.prev': 'Avis précédent',
    'reviews.next': 'Avis suivant',
    'reviews.photo.alt': 'Un casier Consign, 67 rue de Cléry',
    'reviews.visited': 'Visité',

    // How it works
    'how.eyebrow': 'Comment ça marche',
    'how.title': '4 étapes.',
    'how.title.accent': "C'est tout.",
    'how.lede': 'Tout se passe à la machine, en 2 minutes environ.',
    'how.step1.title': 'Choisir la taille',
    'how.step1.desc': "Moyen (45 × 55 × 33 cm) pour 1 valise cabine, Grand (45 × 55 × 85 cm) pour 1 valise soute ou jusqu’à 3 valises cabine.",
    'how.step2.title': 'Choisir la durée',
    'how.step2.desc': "Une demi-journée (jusqu’à 4 heures) ou une journée (24 heures).",
    'how.step3.title': 'Payer par carte',
    'how.step3.desc': 'Visa, Mastercard ou Amex, sans contact possible. Le casier s’ouvre : déposez vos bagages et fermez la porte.',
    'how.step4.title': 'Scanner pour récupérer',
    'how.step4.desc': "Vous recevez un QR code par e‑mail. Scannez-le à la machine pour rouvrir votre casier, pendant les heures d’ouverture (7h–22h).",
    'photos.title': 'Sur place',
    'photos.storefront': 'La laverie du 67 rue de Cléry',
    'photos.machine': 'La machine : choisir, payer, scanner',
    'photos.locker': 'Un casier Grand, valise à l’intérieur',

    // Contact page
    'contact.meta.title': "Contact et aide | Consign, consignes à bagages à Paris",
    'contact.meta.description':
      "Questions, objets oubliés, idées de partenariat : contactez l'équipe Consign.",
    'contact.eyebrow': 'Contact',
    'contact.title': 'Contact et aide',
    'contact.subtitle':
      "Questions, objets oubliés, idées de partenariat : on lit tout et on répond sous 24h.",
    'contact.method.email.label': 'Email',
    'contact.method.email.value': "contact@consignlocker.com",
    'contact.method.email.hint': 'Réponse sous 24 h',
    'contact.method.whatsapp.label': 'WhatsApp',
    'contact.method.whatsapp.value': '+33 6 14 01 04 48',
    'contact.method.whatsapp.hint': 'Pour les urgences',
    'contact.method.visit.label': 'Nos casiers',
    'contact.method.visit.value': '7 laveries à Paris',
    'contact.method.visit.hint': 'Ouvert 7h–22h, voir la carte',
    'contact.form.title': 'Envoyez-nous un message',
    'contact.form.name': 'Votre nom',
    'contact.form.email': 'Votre email',
    'contact.form.subject': 'Sujet',
    'contact.form.subject.general': 'Question générale',
    'contact.form.subject.support': 'Support / objet oublié',
    'contact.form.subject.partnership': 'Partenariat / business',
    'contact.form.message': 'Votre message',
    'contact.form.submit': 'Ouvrir mon mail pour envoyer',
    'contact.form.note':
      "Le bouton ouvre votre application mail avec tout pré-rempli. Rien ne quitte votre appareil tant que vous n'appuyez pas sur envoyer.",

    // Pricing page
    'pricing.meta.title': "Tarifs consigne à bagages à Paris | Consign",
    'pricing.meta.description': "Les tarifs de la consigne à bagages à Paris. Casiers Moyen et Grand, à la demi-journée (jusqu’à 4 h) ou à la journée (24 h), toutes taxes comprises.",
    'pricing.eyebrow': 'Tarifs',
    'pricing.title': "Tarifs de nos",
    'pricing.title.accent': "consignes à bagages",
    'pricing.subtitle': 'Choisissez la taille et la durée qui conviennent à votre journée. Pas de frais cachés, pas de mauvaises surprises.',
    'pricing.locker.m': 'Casier Moyen',
    'pricing.locker.m.dims': '45 × 55 × 33 cm',
    'pricing.locker.m.fit': "1 valise cabine",
    'pricing.locker.l': 'Casier Grand',
    'pricing.locker.l.dims': '45 × 55 × 85 cm',
    'pricing.locker.l.fit': "1 valise soute ou jusqu’à 3 valises cabine",
    'pricing.slot.half': "Demi-journée · jusqu’à 4 h",
    'pricing.slot.day': "Journée · 24 h",
    'pricing.popular': 'Le plus choisi',
    'pricing.note': "Prix toutes taxes comprises. Paiement par carte à la machine, sans compte.",
    'pricing.cta': 'Trouver un casier',
    'pricing.faq.link': 'Des questions ? Consultez la FAQ',

    // Footer
    'footer.tagline': 'Paris, les mains libres.',
    'footer.rights': 'Tous droits réservés.',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions générales',
    'footer.cookies': 'Gérer les cookies',
    'consent.text': 'Nous aimerions mesurer l’audience avec Google Analytics pour améliorer le site. Rien n’est chargé sans votre accord.',
    'consent.more': 'Politique de confidentialité',
    'consent.accept': 'Accepter',
    'consent.refuse': 'Refuser',
    'footer.product': 'Service',
    'footer.company': 'Entreprise',
    'footer.contact': 'Aide',
  },
} as const;

export type Lang = keyof typeof ui;
export type UIKey = keyof (typeof ui)['en'];

/**
 * Returns a translator function bound to a locale.
 * Usage in Astro: const t = useTranslations(Astro.currentLocale);
 *                 <h1>{t('hero.title.a')}</h1>
 */
export function useTranslations(lang: string | undefined) {
  const resolved: Lang = (lang === 'fr' ? 'fr' : 'en');
  return function t(key: UIKey): string {
    return ui[resolved][key] ?? ui[defaultLang][key];
  };
}

/**
 * Helper to build a localized path.
 * EN routes have no prefix (/, /business), FR routes are prefixed (/fr/, /fr/pro).
 */
export function localizedPath(lang: string | undefined, path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'fr') {
    return `/fr${cleanPath === '/' ? '' : cleanPath}`;
  }
  return cleanPath;
}
