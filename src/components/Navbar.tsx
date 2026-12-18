import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Navbar() {
  const { cart, wishlist, openCart } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-mono text-xs uppercase tracking-wider px-3 py-1.5 border-2 transition-transform ${
      isActive
        ? 'bg-ink text-bone border-ink'
        : 'border-transparent hover:border-ink hover:-translate-y-0.5'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-bone border-b-2 border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 border-2 border-ink bg-bone shadow-brutal-sm active:translate-x-0.5 active:translate-y-0.5"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Brand Logo */}
        <Link
          to="/"
          className="font-display text-2xl sm:text-3xl tracking-tight uppercase leading-none flex items-center gap-2"
        >
          <span>Aesthetic Zone</span>
          <span className="hidden sm:inline-block font-mono text-[10px] font-bold bg-tomato text-ink border-2 border-ink px-1.5 py-0.5 -rotate-3">
            09
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Primary">
          <NavLink to="/shop" className={navLinkClass}>
            Shop All
          </NavLink>
          <NavLink to="/request" className={navLinkClass}>
            Source Request
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
        </nav>

        {/* Actions: Wishlist & Bag */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/shop?wishlist=true"
            className="relative flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-ink bg-bone hover:bg-mustard transition-colors shadow-brutal-sm"
            aria-label={`Saved items (${wishlist.length})`}
          >
            <Heart
              className={`w-4 h-4 ${wishlist.length > 0 ? 'fill-tomato text-ink' : ''}`}
            />
            <span className="font-mono text-xs font-bold hidden sm:inline">
              {wishlist.length}
            </span>
          </Link>

          <button
            type="button"
            onClick={openCart}
            className="flex items-center gap-2 px-3 py-1.5 border-2 border-ink bg-mustard hover:bg-tomato transition-colors shadow-brutal-sm active:translate-x-0.5 active:translate-y-0.5"
            aria-label={`Open shopping bag with ${cart.length} items`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="font-mono text-xs font-bold uppercase">
              Bag ({cart.length})
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t-2 border-ink bg-bone px-4 py-4 flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          <Link
            to="/shop"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-sm font-bold uppercase py-2.5 px-3 border-2 border-ink bg-bone hover:bg-mustard"
          >
            Shop All
          </Link>
          <Link
            to="/request"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-sm font-bold uppercase py-2.5 px-3 border-2 border-ink bg-bone hover:bg-mustard"
          >
            Source Request
          </Link>
          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className="font-mono text-sm font-bold uppercase py-2.5 px-3 border-2 border-ink bg-bone hover:bg-mustard"
          >
            About
          </Link>
        </nav>
      )}
    </header>
  );
}
