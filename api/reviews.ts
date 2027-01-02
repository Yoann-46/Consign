// Vercel Serverless Function — GET /api/reviews
// PAUSE (2027-01-02): no call to Google while the Google Cloud bill is being
// investigated. Serves the copy taken from the live site that day.
// To resume: revert the commit that added this pause.

interface VercelResponse {
  status(code: number): VercelResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

const SNAPSHOT = {
  "placeId": "ChIJKVI9zsVv5kcRFh2rMzCSP3s",
  "name": "Consign - luggage storage",
  "rating": 4.9,
  "count": 66,
  "mapsUri": "https://maps.google.com/?cid=8880977725920845078&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA",
  "reviews": [
    {
      "rating": 5,
      "text": "Parfait pour laisser son sac le temps d’une journée pour se promener tranquillement ! je recommande 👍🏻",
      "lang": "fr",
      "author": "Pierre Correa",
      "authorUri": "https://www.google.com/maps/contrib/117021152071280147669/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a/ACg8ocINS3dP4RpmFXpB_YPo7_KXlf_V3WFfAQJPli28DqPMJ890Hg=s128-c0x00000000-cc-rp-mo",
      "publishTime": "2026-12-15T14:36:01.424084214Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2tSb2EySjViMUZDUzBOelMwWmFZa2xETmpOd2JVRRAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    },
    {
      "rating": 5,
      "text": "Je recommande , j’ai pu y ranger mon sac à dos pour la journée , ce fut une superbe expérience",
      "lang": "fr",
      "author": "Gautier Latron",
      "authorUri": "https://www.google.com/maps/contrib/106246443969474458260/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a-/ALV-UjVwg01YJM7TgIuQO3-PJm_JhiTA2qJPnb2nllgIyojVo2n3rLd0=s128-c0x00000000-cc-rp-mo-ba2",
      "publishTime": "2026-12-10T12:39:37.053761553Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2xSQlFtOU5NWEF0ZVU5MlJUZG9TRGhDWVZsU2JuYxAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    },
    {
      "rating": 5,
      "text": "One of the best luggage storage solutions I’ve used, allowing me to leave my bags somewhere safe and enjoy the city before my flight.\n\nThe location is excellent—easy to find and easy to get to. Most importantly for me, it gives you a real sense of trust and security when leaving your luggage there, unlike other locations where I’ve found myself wondering three times whether I should leave valuables inside.\n\nI was also extremely happy that the lockers are not simply out in the open, but are located in a separate room, which gives you an even greater sense of security and peace of mind. The fact that the area is also monitored by security cameras makes you feel that your belongings are genuinely well protected.\n\nThe whole process is extremely simple and fast: no account, no unnecessary steps—just an email address and payment directly at the POS terminal. Then you receive a QR code that you can use to reopen your locker as many times as you need.\n\nAnd something that is very, very important to me: it is extremely easy to understand exactly how much the service you choose will cost.\n\nThank you for the service and for keeping my luggage safe!",
      "lang": "en",
      "author": "Vlad Ion",
      "authorUri": "https://www.google.com/maps/contrib/115020688161647921343/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a-/ALV-UjVbX5PmYjQE3FBywhneUPUN1W1bgRJqGOO3boIhb5CQO8oG4h2Z=s128-c0x00000000-cc-rp-mo",
      "publishTime": "2026-09-23T14:46:33.255703734Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25aUVkxSjNSRWxmYjBSc01ubzFabDh5WkdFM2NWRRAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    },
    {
      "rating": 5,
      "text": "Easy access, large storage and clean.",
      "lang": "en",
      "author": "Charlotte Bobet",
      "authorUri": "https://www.google.com/maps/contrib/111295599493390662417/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a-/ALV-UjVfNqigOB4WOFnv7dAMUhUwdBIeeo1cdM5enae1trpV76ejSUTQCw=s128-c0x00000000-cc-rp-mo",
      "publishTime": "2026-09-23T11:26:44.417284309Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT25WWmMxZzJWVU52UjFOamNsRTJSM2RIYzBGNVgxRRAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    },
    {
      "rating": 5,
      "text": "Ce local nous a sauvé la vie, très simple d’accès et d’utilisation, idéal pour continuer de profiter de la ville avant un train ou avion!! Je recommande vivement",
      "lang": "fr",
      "author": "Hubert Frizac",
      "authorUri": "https://www.google.com/maps/contrib/112345763885084591205/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a-/ALV-UjWALHhSjOTLW_7T8k1Cr749PA0K_olo5h2XK6ltO48lXF3O7RlUgg=s128-c0x00000000-cc-rp-mo",
      "publishTime": "2026-09-23T09:23:25.558826474Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2tod2FuTk1WbTFMYkdOeU9IVm1aREppTldwcVJFRRAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    },
    {
      "rating": 5,
      "text": "Einfache Bedienung, super Location.",
      "lang": "de",
      "author": "M Korradi",
      "authorUri": "https://www.google.com/maps/contrib/118234654509781796473/reviews",
      "authorPhoto": "https://lh3.googleusercontent.com/a/ACg8ocKR98ltTAYP8Bivfxkib8domC3Ig1F7-lIBNtgNgF9NhQGCjQ=s128-c0x00000000-cc-rp-mo-ba2",
      "publishTime": "2026-09-23T09:23:07.129246368Z",
      "uri": "https://www.google.com/maps/reviews/data=!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT21sTldHNXhPVXhNTWpOVmJUaFlXakpYTTJ0U1VIYxAB!2m1!1s0x47e66fc5ce3d5229:0x7b3f923033ab1d16"
    }
  ],
  "updatedAt": "2027-01-02T18:00:37.826Z"
};

export default function handler(_req: unknown, res: VercelResponse) {
  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  res.status(200).json(SNAPSHOT);
}
