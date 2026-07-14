import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          Miranda
        </Link>
        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/#calendar">Calendar</Link>
        </nav>
      </div>
    </header>
  );
}
