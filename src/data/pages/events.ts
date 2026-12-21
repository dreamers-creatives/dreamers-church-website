/**
 * /events page-only data.
 *
 * Bold phrases inside event descriptions, as shown on the live /events page
 * (<strong> in capture/pages/events.html). src/data/events.ts has no field
 * for this yet; if one is added there (e.g. `bold?: string[]`), move these
 * into it and delete this map.
 */
export const eventBold: Record<string, string[]> = {
  'small-groups-sign-up-2027': ['Small Groups are going', 'There’s a place for you.'],
  'youth-summer-camp-2027': ["Dreamer's Youth Camp 2027 is going to be Amazing!"],
};
