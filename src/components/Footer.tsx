import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-ink text-bone border-t-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Newsletter */}
        <div className="md:col-span-5 space-y-4">
          <span className="inline-block font-mono text-[11px] font-bold uppercase bg-mustard text-ink px-2 py-0.5 border border-bone">
            Drop Alerts
          </span>
          <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight">
            First dibs on every Thursday drop.
          </h2>
          <p className="font-sans text-sm text-bone/80 max-w-sm">
            No spam, no weekly essays. Just a text-only heads-up 15 minutes before new limited-run racks go live.
          </p>

          {subscribed ? (
            <div className="bg-sage text-ink border-2 border-bone p-3 font-mono text-xs font-bold uppercase">
              You are on the list. Watch your inbox Thursday at 7 PM IST.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-md">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 bg-bone text-ink font-mono text-xs px-3 py-2.5 border-2 border-bone placeholder:text-ink/50"
              />
              <button
                type="submit"
                className="bg-tomato text-ink font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 border-bone hover:bg-mustard transition-colors shrink-0"
              >
                Join Drop List
              </button>
            </form>
          )}
        </div>

        {/* Links */}
        <div className="md:col-span-3 space-y-3">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-mustard">
            Navigate
          </h3>
          <ul className="space-y-2 font-mono text-xs uppercase">
            <li>
              <Link to="/shop" className="hover:underline inline-flex items-center gap-1">
                Shop All <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Denim" className="hover:underline">
                Denim
              </Link>
            </li>
            <li>
              <Link to="/shop?category=Jackets" className="hover:underline">
                Workwear &amp; Jackets
              </Link>
            </li>
            <li>
              <Link to="/request" className="hover:underline">
                Source Request
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                Our Story
              </Link>
            </li>
          </ul>
        </div>

        {/* Locations & Details */}
        <div className="md:col-span-4 space-y-3">
          <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-mustard">
            Studio &amp; Dispatch
          </h3>
          <p className="font-mono text-xs leading-relaxed text-bone/85">
            Bandra West Studio, Mumbai 400050
            <br />
            Open for weekend walk-ins: Sat–Sun, 12–8 PM
          </p>
          <p className="font-mono text-xs text-bone/70">
            hello@aestheticzone.in • @aestheticzone.in
          </p>
        </div>
      </div>

      {/* Giant Wordmark */}
      <div className="border-t-2 border-bone/20 px-4 sm:px-6 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="font-display text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight leading-none text-bone">
            AESTHETIC ZONE
          </p>
          <p className="font-mono text-[11px] uppercase text-bone/60">
            © {new Date().getFullYear()} Aesthetic Zone. Limited drops only.
          </p>
        </div>
      </div>
    </footer>
  );
}
