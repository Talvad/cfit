import Link from 'next/link';
import NavLinks from '@/components/NavLinks';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-edge bg-ink/85 backdrop-blur-xl">
      <div className="wrap flex h-18 items-center justify-between">
        <NavLinks />

        <Link href="/#join" className="btn btn--sm hidden md:inline-flex">
          Join now
        </Link>
      </div>
    </header>
  );
}
