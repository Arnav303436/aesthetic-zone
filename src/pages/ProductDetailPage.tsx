import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingBag, Check, Ruler, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart, isInCart, toggleWishlist, isWishlisted } = useStore();

  const product = products.find((p) => p.slug === slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-5xl uppercase">Piece Not Found</h1>
        <p className="font-sans text-base text-ink/80">
          This piece might have moved or the link is mistyped.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase px-5 py-3 bg-ink text-bone border-2 border-ink shadow-brutal"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>
      </div>
    );
  }

  const inBag = isInCart(product.id);
  const saved = isWishlisted(product.id);
  const pairsWithProducts = products.filter((p) => product.pairsWith.includes(p.id));

  const editionBadgeColor =
    product.edition === 'Limited'
      ? 'bg-tomato'
      : product.edition === 'Heavyweight'
      ? 'bg-mustard'
      : 'bg-sage';

  const measurementEntries = Object.entries(product.measurements).filter(
    ([, val]) => Boolean(val)
  );

  return (
    <div className="bg-bone min-h-screen">
      {/* Top Breadcrumb */}
      <div className="border-b-2 border-ink bg-bone-dim">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase hover:text-tomato"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Racks
          </Link>
          <span className="font-mono text-xs uppercase text-ink/70">
            {product.category} / {product.dropCode}
          </span>
        </div>
      </div>

      {/* Main Product Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/5] border-2 border-ink bg-bone-dim shadow-brutal overflow-hidden grain-overlay">
            <img
              src={product.images[activeImageIdx] || product.images[0]}
              alt={`${product.brand} ${product.name} view ${activeImageIdx + 1}`}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-3 left-3 font-mono text-xs font-bold uppercase bg-mustard border-2 border-ink px-2.5 py-1 shadow-brutal-sm -rotate-2">
              {product.dropCode} — No Restock
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-square border-2 border-ink overflow-hidden transition-transform ${
                    activeImageIdx === idx
                      ? 'ring-2 ring-ink ring-offset-2 ring-offset-bone'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border-b-2 border-ink pb-5 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase bg-ink text-bone px-2 py-0.5">
                {product.brand}
              </span>
              <span className="font-mono text-xs font-bold uppercase border border-ink px-2 py-0.5 bg-bone-dim">
                {product.dropCode}
              </span>
              <span
                className={`font-mono text-xs font-bold uppercase border border-ink px-2 py-0.5 ${editionBadgeColor}`}
              >
                {product.edition}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-tight leading-none pt-1">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 pt-2">
              <p className="font-mono text-3xl font-bold">
                ₹{product.price.toLocaleString('en-IN')}
              </p>
              <span className="font-mono text-xs uppercase text-ink/70">
                Incl. all taxes • {product.colorway}
              </span>
            </div>
          </div>

          {/* Story */}
          <p className="font-sans text-base leading-relaxed text-ink/90">
            {product.story}
          </p>

          {/* Size & Fabric Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border-2 border-ink bg-bone p-3.5 shadow-brutal-sm">
              <span className="font-mono text-[11px] font-bold uppercase text-ink/65 block mb-1">
                Size &amp; Silhouette
              </span>
              <p className="font-display text-2xl">{product.size}</p>
              <p className="font-mono text-xs mt-1">{product.fitNote}</p>
            </div>

            <div className="border-2 border-ink bg-bone p-3.5 shadow-brutal-sm">
              <span className="font-mono text-[11px] font-bold uppercase text-ink/65 block mb-1">
                Fabric &amp; Finish
              </span>
              <p className="font-mono text-xs font-bold uppercase mb-1">
                {product.edition}
              </p>
              <p className="font-sans text-xs leading-snug text-ink/85">
                {product.fabricNote}
              </p>
            </div>
          </div>

          {/* Measurements Table */}
          <div className="border-2 border-ink bg-bone shadow-brutal-sm">
            <div className="px-4 py-2.5 bg-bone-dim border-b-2 border-ink flex items-center gap-2">
              <Ruler className="w-4 h-4" />
              <h2 className="font-mono text-xs font-bold uppercase">
                Flat Measurements (Measured by Hand)
              </h2>
            </div>
            <table className="w-full text-left border-collapse">
              <tbody>
                {measurementEntries.map(([key, value]) => (
                  <tr key={key} className="border-b border-ink/20 last:border-b-0">
                    <th className="py-2.5 px-4 font-mono text-xs uppercase font-bold w-1/2 bg-bone">
                      {key}
                    </th>
                    <td className="py-2.5 px-4 font-mono text-xs">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => addToCart(product)}
              disabled={inBag}
              className={`flex-1 py-4 px-6 font-mono text-sm font-bold uppercase border-2 border-ink shadow-brutal flex items-center justify-center gap-2 transition-colors ${
                inBag
                  ? 'bg-sage text-ink cursor-default'
                  : 'bg-tomato text-ink hover:bg-mustard active:translate-x-0.5 active:translate-y-0.5'
              }`}
            >
              {inBag ? (
                <>
                  <Check className="w-5 h-5" /> Added To Your Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" /> Add To Bag — ₹
                  {product.price.toLocaleString('en-IN')}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              className={`w-14 border-2 border-ink shadow-brutal flex items-center justify-center transition-colors ${
                saved ? 'bg-mustard' : 'bg-bone hover:bg-mustard'
              }`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-tomato text-ink' : ''}`} />
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-ink/75 pt-1">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Brand-new, unworn &amp; QC-checked. Ships plastic-free within 48h.</span>
          </div>
        </div>
      </section>

      {/* Pairs Well With */}
      {pairsWithProducts.length > 0 && (
        <section className="border-t-2 border-ink bg-bone-dim py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="font-mono text-xs font-bold uppercase bg-sage border border-ink px-2 py-0.5 inline-block mb-2">
                Styled Together
              </span>
              <h2 className="font-display text-3xl sm:text-4xl uppercase">
                Pairs Well With
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {pairsWithProducts.map((item, idx) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  tiltDirection={idx % 2 === 0 ? 'left' : 'right'}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
