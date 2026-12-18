import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { ProductCard } from '../components/ProductCard';
import { useReveal } from '../hooks/useReveal';
import type { Category } from '../types';

const BENTO_CATEGORIES: {
  name: Category;
  span: string;
  bg: string;
  tag: string;
  image: string;
}[] = [
  {
    name: 'Denim',
    span: 'md:col-span-2 md:row-span-2',
    bg: 'bg-mustard',
    tag: '501s, Carpenters & Moto',
    image:
      'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Jackets',
    span: 'md:col-span-2',
    bg: 'bg-tomato',
    tag: 'Canvas, Leather & Satin',
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Tees',
    span: 'md:col-span-1',
    bg: 'bg-bone',
    tag: 'Single-Stitch & Heavy',
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Y2K',
    span: 'md:col-span-1',
    bg: 'bg-sage',
    tag: 'Low-Rise & Mesh',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Vintage Sportswear',
    span: 'md:col-span-2',
    bg: 'bg-bone',
    tag: '90s Nylon & Fleece',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Accessories',
    span: 'md:col-span-2',
    bg: 'bg-mustard',
    tag: 'Shades, Caps & Bags',
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
  },
];

const IG_FEED = [
  {
    src: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80',
    alt: 'Sorted vintage tees on wooden hangers',
    caption: 'Thursday rack prep',
  },
  {
    src: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=600&q=80',
    alt: 'Curated neutral and denim garments on studio rack',
    caption: 'Bandra studio pull',
  },
  {
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80',
    alt: 'Streetwear editorial fit check',
    caption: 'Fit check #44',
  },
  {
    src: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=600&q=80',
    alt: 'Stack of folded pre-loved cotton shirts',
    caption: 'Freshly steamed',
  },
  {
    src: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80',
    alt: 'Vintage denim jacket close up',
    caption: 'Grade A patina',
  },
  {
    src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80',
    alt: 'Y2K styling on urban street',
    caption: '2003 called',
  },
];

export function HomePage() {
  const { products } = useStore();
  const latestDrop = products.filter((p) => p.isLatestDrop);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const bentoReveal = useReveal();
  const stepsReveal = useReveal();

  const scrollDrop = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const offset = dir === 'left' ? -340 : 340;
    scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Top Marquee */}
      <MarqueeTicker variant="mustard" />

      {/* HERO SECTION */}
      <section className="border-b-2 border-ink bg-bone overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase bg-sage border-2 border-ink px-3 py-1 shadow-brutal-sm -rotate-1">
              <Sparkles className="w-3.5 h-3.5" />
              Drop 09 Live — 22 Pieces
            </div>

            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl xl:text-[7.2rem] uppercase leading-[0.88] tracking-tight text-ink">
              WEAR IT
              <br />
              <span className="inline-block bg-tomato text-ink px-3 border-2 border-ink shadow-brutal mt-2 -rotate-1">
                AGAIN.
              </span>
            </h1>

            <p className="font-sans text-base sm:text-lg max-w-md leading-relaxed text-ink/90">
              Curated pre-loved denim, heavy workwear, and 90s sportswear. Every piece is one of one—measured by hand, steamed, and ready for a second life.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase px-6 py-3.5 bg-ink text-bone border-2 border-ink shadow-brutal hover:bg-tomato hover:text-ink transition-colors active:translate-x-0.5 active:translate-y-0.5"
              >
                Shop Latest Drop <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/sell"
                className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase px-6 py-3.5 bg-bone text-ink border-2 border-ink shadow-brutal hover:bg-mustard transition-colors"
              >
                Sell Your Closet
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t-2 border-dashed border-ink/40 max-w-md">
              <div>
                <p className="font-display text-2xl">1 OF 1</p>
                <p className="font-mono text-[11px] uppercase text-ink/75">No restocks</p>
              </div>
              <div>
                <p className="font-display text-2xl">GRADED</p>
                <p className="font-mono text-[11px] uppercase text-ink/75">A / B / Worn-in</p>
              </div>
              <div>
                <p className="font-display text-2xl">48H</p>
                <p className="font-mono text-[11px] uppercase text-ink/75">Pan-India ship</p>
              </div>
            </div>
          </div>

          {/* Right Collage of 4 Tilted Product Images */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-lg mx-auto">
              {/* Photo 1 */}
              <Link
                to="/product/90s-levis-501-sunfaded-indigo"
                className="group relative border-2 border-ink bg-bone p-2 shadow-brutal -rotate-2 hover:rotate-0 transition-transform"
              >
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 bg-mustard border border-ink/40 opacity-90 z-10" aria-hidden="true" />
                <div className="aspect-[4/5] overflow-hidden border border-ink grain-overlay">
                  <img
                    src="https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80"
                    alt="90s Levi's 501 sun-faded denim"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>LEVI&apos;S 501</span>
                  <span>₹2,650</span>
                </div>
              </Link>

              {/* Photo 2 */}
              <Link
                to="/product/carhartt-detroit-canvas-work-jacket"
                className="group relative border-2 border-ink bg-bone p-2 shadow-brutal rotate-2 translate-y-4 hover:rotate-0 transition-transform"
              >
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 bg-sage border border-ink/40 opacity-90 z-10" aria-hidden="true" />
                <div className="aspect-[4/5] overflow-hidden border border-ink grain-overlay">
                  <img
                    src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80"
                    alt="Carhartt duck canvas work jacket"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>CARHARTT</span>
                  <span>₹4,600</span>
                </div>
              </Link>

              {/* Photo 3 */}
              <Link
                to="/product/nike-center-swoosh-nylon-track-top"
                className="group relative border-2 border-ink bg-bone p-2 shadow-brutal rotate-1 hover:rotate-0 transition-transform"
              >
                <div className="aspect-[4/5] overflow-hidden border border-ink grain-overlay">
                  <img
                    src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80"
                    alt="90s Nike nylon track jacket"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>NIKE 98</span>
                  <span>₹2,950</span>
                </div>
              </Link>

              {/* Photo 4 */}
              <Link
                to="/product/oakley-y2k-wrap-sport-sunglasses"
                className="group relative border-2 border-ink bg-bone p-2 shadow-brutal -rotate-2 translate-y-4 hover:rotate-0 transition-transform"
              >
                <span className="absolute -bottom-2 -right-2 font-mono text-[10px] font-bold uppercase bg-tomato text-ink border-2 border-ink px-2 py-0.5 rotate-3 z-10">
                  Just In
                </span>
                <div className="aspect-[4/5] overflow-hidden border border-ink grain-overlay">
                  <img
                    src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
                    alt="Oakley Y2K wraparound sunglasses"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span>OAKLEY 05</span>
                  <span>₹3,400</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST DROP HORIZONTAL SCROLL SECTION */}
      <section className="border-b-2 border-ink bg-bone-dim py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase bg-ink text-bone px-2.5 py-1 inline-block mb-2">
                Fresh Off The Steamer
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight">
                Latest Drop
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollDrop('left')}
                aria-label="Scroll latest drop left"
                className="w-10 h-10 border-2 border-ink bg-bone flex items-center justify-center shadow-brutal-sm hover:bg-mustard transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollDrop('right')}
                aria-label="Scroll latest drop right"
                className="w-10 h-10 border-2 border-ink bg-bone flex items-center justify-center shadow-brutal-sm hover:bg-mustard transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/shop"
                className="ml-2 font-mono text-xs font-bold uppercase px-4 py-2.5 border-2 border-ink bg-bone hover:bg-tomato transition-colors shadow-brutal-sm"
              >
                View All ({products.length})
              </Link>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
          >
            {latestDrop.map((product, i) => (
              <div
                key={product.id}
                className="w-[265px] sm:w-[290px] shrink-0 snap-start"
              >
                <ProductCard
                  product={product}
                  tiltDirection={i % 2 === 0 ? 'left' : 'right'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENTO GRID OF CATEGORIES */}
      <section className="border-b-2 border-ink bg-bone py-14 sm:py-20">
        <div
          ref={bentoReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 reveal-item ${
            bentoReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase text-ink/70">
                Browse By Rack
              </span>
              <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight">
                Pick Your Zone
              </h2>
            </div>
            <Link
              to="/shop"
              className="hidden sm:inline-flex items-center gap-1 font-mono text-xs font-bold uppercase underline underline-offset-4 hover:text-tomato"
            >
              See Full Catalog <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {BENTO_CATEGORIES.map((cat) => {
              const count = products.filter((p) => p.category === cat.name).length;
              return (
                <Link
                  key={cat.name}
                  to={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className={`${cat.span} ${cat.bg} group relative border-2 border-ink shadow-brutal overflow-hidden min-h-[200px] sm:min-h-[220px] flex flex-col justify-between p-4 hover:-translate-y-1 transition-transform`}
                >
                  <div className="flex items-start justify-between gap-2 relative z-10">
                    <span className="font-mono text-[11px] font-bold uppercase bg-bone border border-ink px-2 py-0.5">
                      {count} pcs
                    </span>
                    <span className="w-8 h-8 bg-bone border-2 border-ink flex items-center justify-center group-hover:bg-ink group-hover:text-bone transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="relative z-10 mt-8 bg-bone/95 border-2 border-ink p-3 shadow-brutal-sm">
                    <h3 className="font-display text-2xl sm:text-3xl uppercase leading-none">
                      {cat.name}
                    </h3>
                    <p className="font-mono text-[11px] uppercase text-ink/75 mt-1">
                      {cat.tag}
                    </p>
                  </div>

                  <img
                    src={cat.image}
                    alt={`${cat.name} collection`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 group-hover:scale-105 transition-all duration-300"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 3 STEPS */}
      <section className="border-b-2 border-ink bg-bone-dim py-14 sm:py-20">
        <div
          ref={stepsReveal.ref}
          className={`max-w-7xl mx-auto px-4 sm:px-6 reveal-item ${
            stepsReveal.visible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-10">
            <span className="font-mono text-xs font-bold uppercase bg-mustard border-2 border-ink px-2.5 py-1 inline-block mb-2">
              Zero Mystery
            </span>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'We Source',
                copy: 'We dig through deadstock bales, collector closets, and vintage warehouses across India and abroad so you do not have to.',
                accent: 'bg-mustard',
              },
              {
                num: '02',
                title: 'We Curate',
                copy: 'Every garment is washed, steamed, flat-measured, and graded honestly (A, B, or Worn-in). Flaws are always photographed.',
                accent: 'bg-sage',
              },
              {
                num: '03',
                title: 'You Wear',
                copy: 'One of one. Ships plastic-free within 48 hours from our Mumbai studio. Once a piece sells, the listing is gone for good.',
                accent: 'bg-tomato',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-bone border-2 border-ink p-6 shadow-brutal flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-sm font-bold px-3 py-1 border-2 border-ink ${step.accent}`}
                  >
                    STEP {step.num}
                  </span>
                  <span className="font-mono text-xs uppercase text-ink/50">
                    AZ—STD
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl uppercase mb-2">{step.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-ink/85">
                    {step.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY STATS STRIP */}
      <section className="border-b-2 border-ink bg-tomato text-ink py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="border-2 border-ink bg-bone p-5 shadow-brutal">
            <p className="font-display text-4xl sm:text-5xl">2,400+</p>
            <p className="font-mono text-xs font-bold uppercase mt-1">
              Garments kept out of landfills since 2024
            </p>
          </div>
          <div className="border-2 border-ink bg-bone p-5 shadow-brutal">
            <p className="font-display text-4xl sm:text-5xl">6.4M L</p>
            <p className="font-mono text-xs font-bold uppercase mt-1">
              Estimated water saved vs. new fast fashion
            </p>
          </div>
          <div className="border-2 border-ink bg-bone p-5 shadow-brutal">
            <p className="font-display text-4xl sm:text-5xl">100%</p>
            <p className="font-mono text-xs font-bold uppercase mt-1">
              Hand-checked, steamed &amp; measured flat
            </p>
          </div>
        </div>
      </section>

      {/* SELL TO US CTA */}
      <section className="border-b-2 border-ink bg-sage text-ink py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="font-mono text-xs font-bold uppercase bg-bone border-2 border-ink px-2.5 py-1 inline-block">
              Closet Cleanout
            </span>
            <h2 className="font-display text-4xl sm:text-6xl uppercase leading-[0.92]">
              Got good stuff sitting in the back?
            </h2>
            <p className="font-sans text-base text-ink/90">
              Send us photos of your vintage denim, jackets, or deadstock tees. Get a cash UPI quote or +20% store credit within 24 hours.
            </p>
          </div>
          <Link
            to="/sell"
            className="shrink-0 inline-flex items-center gap-2 font-mono text-sm font-bold uppercase px-7 py-4 bg-ink text-bone border-2 border-ink shadow-brutal hover:bg-mustard hover:text-ink transition-colors"
          >
            Sell With Us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* INSTAGRAM-STYLE PHOTO GRID */}
      <section className="bg-bone py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="font-mono text-xs font-bold uppercase text-ink/70">
                Seen In The Wild
              </span>
              <h2 className="font-display text-3xl sm:text-4xl uppercase">
                @AESTHETICZONE.IN
              </h2>
            </div>
            <p className="font-mono text-xs uppercase text-ink/75">
              Tag us in your 1-of-1 fits
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {IG_FEED.map((post, idx) => (
              <div
                key={idx}
                className="group relative aspect-square border-2 border-ink overflow-hidden bg-bone-dim grain-overlay shadow-brutal-sm"
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-ink/85 text-bone px-2 py-1.5 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="font-mono text-[10px] uppercase truncate">{post.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
