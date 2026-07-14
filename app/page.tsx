import SeasonCalendar from '@/components/SeasonCalendar';
import { seasonTitle } from '@/data/season';

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>{seasonTitle}</h1>
        <p>All the dates for this season in one place.</p>
      </section>
      <SeasonCalendar />
    </>
  );
}
