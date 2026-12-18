import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, clearCart, subtotal } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
    setTimeout(() => {
      setCheckedOut(false);
      closeCart();
    }, 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/50"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside className="relative z-10 w-full max-w-md bg-bone border-l-2 border-ink flex flex-col h-full shadow-brutal-lg">
        {/* Header */}
        <div className="p-4 border-b-2 border-ink flex items-center justify-between bg-mustard">
          <div>
            <h2 className="font-display text-2xl uppercase tracking-tight leading-none">
              Your Bag ({cart.length})
            </h2>
            <p className="font-mono text-[11px] font-bold uppercase mt-1">
              Limited drop — free shipping over ₹2,999
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="w-9 h-9 border-2 border-ink bg-bone flex items-center justify-center shadow-brutal-sm hover:bg-tomato transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {checkedOut ? (
            <div className="border-2 border-ink bg-sage p-6 text-center space-y-3 shadow-brutal my-8">
              <CheckCircle2 className="w-10 h-10 mx-auto text-ink" />
              <h3 className="font-display text-2xl uppercase">Order Confirmed</h3>
              <p className="font-mono text-xs">
                Demo checkout complete. Your limited-drop order is packed in spirit.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="stitched-box p-8 text-center space-y-4 my-8">
              <p className="font-display text-2xl uppercase">Bag is empty</p>
              <p className="font-sans text-sm text-ink/80">
                Nothing in here yet. Good drops move fast.
              </p>
              <Link
                to="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase px-4 py-2.5 bg-ink text-bone border-2 border-ink hover:bg-tomato hover:text-ink transition-colors"
              >
                Browse the racks <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 border-2 border-ink bg-bone shadow-brutal-sm"
              >
                <Link
                  to={`/product/${item.slug}`}
                  onClick={closeCart}
                  className="w-20 h-24 shrink-0 border-2 border-ink overflow-hidden bg-bone-dim"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase text-ink/70">
                        {item.brand} • {item.size}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="p-1 hover:bg-tomato border border-transparent hover:border-ink transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="font-sans font-bold text-sm leading-tight hover:underline block truncate"
                    >
                      {item.name}
                    </Link>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 border border-ink bg-bone-dim">
                      {item.edition}
                    </span>
                    <span className="font-mono text-sm font-bold">
                      ₹{item.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkedOut && (
          <div className="p-4 border-t-2 border-ink bg-bone-dim space-y-3">
            <div className="flex items-center justify-between font-mono text-xs uppercase">
              <span>Shipping</span>
              <span>{subtotal >= 2999 ? 'FREE' : '₹149'}</span>
            </div>
            <div className="flex items-center justify-between font-mono text-base font-bold border-t-2 border-dashed border-ink pt-2">
              <span>SUBTOTAL</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 bg-tomato text-ink font-mono text-sm font-bold uppercase border-2 border-ink shadow-brutal hover:bg-mustard transition-colors active:translate-x-0.5 active:translate-y-0.5"
            >
              Checkout (Demo) — ₹{(subtotal + (subtotal >= 2999 ? 0 : 149)).toLocaleString('en-IN')}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
