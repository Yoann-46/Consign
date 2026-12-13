// /llms.txt : a short, factual summary of Consign for AI assistants
// (ChatGPT, Perplexity, Claude…). Generated from src/data/locations.ts.
import type { APIRoute } from 'astro';
import { LOCATIONS, SITE, locationPath, fullAddress } from '../data/locations';
import { PRICES, EMAIL, PHONE_DISPLAY } from '../lib/site';

export const GET: APIRoute = () => {
  const line = (l: (typeof LOCATIONS)[number]) =>
    `- [Luggage storage ${l.area.en}](${SITE}${locationPath('en', l.slug)}): ${fullAddress(l)}, ${l.metro.name} metro (line ${l.metro.lines}), ${l.hours.label.en}${l.status === 'soon' ? '. Coming soon, not open yet.' : '. Open.'}`;
  const body = `# Consign

> Self-service luggage lockers in Paris, inside laundromats near train stations and sights. No app, no booking: pay by card at the machine, the locker opens, you get a QR code by email to collect your bags.

## Prices (all taxes included)
- Medium locker (${PRICES.m.dims} cm, 1 cabin suitcase): €${PRICES.m.half} up to 4 hours, €${PRICES.m.day} for 24 hours
- Large locker (${PRICES.l.dims} cm, 1 checked suitcase or up to 3 cabin bags): €${PRICES.l.half} up to 4 hours, €${PRICES.l.day} for 24 hours
- Overstay: a half-day becomes a day; then one more day per 24 hours started. Maximum 2 months.

## Locations
${LOCATIONS.map(line).join('\n')}

## Pages
- [All lockers on a map](${SITE}/lockers)
- [Prices](${SITE}/pricing)
- [Contact](${SITE}/contact): ${EMAIL}, ${PHONE_DISPLAY} (phone and WhatsApp)
- French version: ${SITE}/fr
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
