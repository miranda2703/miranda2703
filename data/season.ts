// Edit this file to change the events shown in the season calendar.
// Dates use YYYY-MM-DD format.

export type SeasonEvent = {
  date: string;
  title: string;
  location: string;
  note?: string;
};

export const seasonTitle = 'Season 2026';

export const events: SeasonEvent[] = [
  {
    date: '2026-01-17',
    title: 'Season opener',
    location: 'Tbilisi',
    note: 'First event of the season',
  },
  {
    date: '2026-02-21',
    title: 'Winter meet',
    location: 'Bakuriani',
  },
  {
    date: '2026-04-11',
    title: 'Spring event',
    location: 'Batumi',
  },
  {
    date: '2026-06-06',
    title: 'Summer festival',
    location: 'Tbilisi',
  },
  {
    date: '2026-09-12',
    title: 'Autumn meet',
    location: 'Kutaisi',
  },
  {
    date: '2026-11-28',
    title: 'Season finale',
    location: 'Tbilisi',
    note: 'Last event of the season',
  },
];
