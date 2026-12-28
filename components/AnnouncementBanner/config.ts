/**
 * Not in AnnouncementBanner.tsx: that file is `'use client'`, and every export
 * of a client module reaches a server component as a client reference rather
 * than its value — so the layout's build-time expiry check would compare
 * against an object and silently never render the banner.
 */

/** Hide the banner after this date, checked at build time and again in the browser. */
export const ANNOUNCEMENT_EXPIRES = '2027-01-28';

/** The article the banner points at. */
export const ANNOUNCEMENT_HREF =
  '/news/2026/12/28/shawn-mckee-elected-osg-council-chair';

/** The banner's headline. */
export const ANNOUNCEMENT_TEXT =
  'Congratulations to Shawn McKee, the new OSG Council Chair!';
