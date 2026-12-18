import { Link } from 'react-router-dom';
import { Heart, Plus, Check } from 'lucide-react';
import type { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  tiltDirection?: 'left' | 'right';
}

export function ProductCard({ product, tiltDirection = 'left' }: ProductCardProps) {
  const { addToCart, isInCart, toggleWishlist, isWishlisted } = useStore();
  const inBag = isInCart(product.id);
  const saved = isWishlisted(product.id);

  const editionBadgeColor =
    product.edition === 'Limited'
      ? 'bg-tomato text-ink'
      : product.edition === 'Heavyweight'
      ? 'bg-mustard text-ink'
      : 'bg-sage text-ink';

  const hoverTilt =
    tiltDirection === 'left' ? 'hover:-rotate-1' : 'hover:rotate-1';

  return (
    <article
      className={`group bg-bone border-2 border-ink shadow-brutal transition-transform duration-200 ${hoverTilt} flex flex-col`}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] border-b-2 border-ink overflow-hidden bg-bone-dim grain-overlay">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name} — ${product.colorway}`}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Sticker: Drop Code */}
        <span className="absolute top-2.5 left-2.5 font-mono text-[10px] font-bold uppercase tracking-wider bg-mustard text-ink border-2 border-ink px-2 py-0.5 shadow-brutal-sm -rotate-2">
          {product.dropCode}
        </span>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-bone border-2 border-ink shadow-brutal-sm hover:bg-tomato transition-colors"
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-tomato text-ink' : 'text-ink'}`} />
        </button>

        {/* Hang-tag Price Label */}
        <div className="absolute bottom-2.5 right-2.5 bg-bone border-2 border-ink px-2.5 py-1 shadow-brutal-sm flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-ink" aria-hidden="true" />
          <span className="font-mono text-xs font-bold">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink/70">
              {product.brand}
            </span>
            <span className="font-mono text-[11px] font-bold border border-ink px-1.5 py-0.5 bg-bone-dim">
              {product.size}
            </span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="font-sans font-bold text-base leading-snug hover:underline block"
          >
            {product.name}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t-2 border-dashed border-ink/30">
          <span
            className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border border-ink ${editionBadgeColor}`}
          >
            {product.edition}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={inBag}
            className={`font-mono text-xs font-bold uppercase px-2.5 py-1 border-2 border-ink flex items-center gap-1 transition-colors ${
              inBag
                ? 'bg-sage text-ink cursor-default'
                : 'bg-ink text-bone hover:bg-tomato hover:text-ink'
            }`}
          >
            {inBag ? (
              <>
                <Check className="w-3.5 h-3.5" />
                In Bag
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
