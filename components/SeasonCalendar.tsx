import { events, type SeasonEvent } from '@/data/season';

const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return `${monthNames[month - 1]} ${day}, ${year}`;
}

function groupByMonth(list: SeasonEvent[]) {
  const groups = new Map<string, SeasonEvent[]>();
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  for (const event of sorted) {
    const [year, month] = event.date.split('-').map(Number);
    const key = `${monthNames[month - 1]} ${year}`;
    const group = groups.get(key) ?? [];
    group.push(event);
    groups.set(key, group);
  }
  return groups;
}

export default function SeasonCalendar() {
  const grouped = groupByMonth(events);

  return (
    <section id="calendar" className="calendar">
      <h2>Calendar</h2>
      {[...grouped.entries()].map(([month, monthEvents]) => (
        <div key={month} className="calendar-month">
          <h3>{month}</h3>
          <ul className="event-list">
            {monthEvents.map((event) => (
              <li key={`${event.date}-${event.title}`} className="event">
                <span className="event-date">{formatDate(event.date)}</span>
                <span className="event-title">{event.title}</span>
                <span className="event-location">{event.location}</span>
                {event.note && <span className="event-note">{event.note}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
