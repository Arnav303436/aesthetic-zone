import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="bg-bone min-h-screen">
      {/* Header */}
      <section className="border-b-2 border-ink bg-mustard py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="font-mono text-xs font-bold uppercase bg-bone border-2 border-ink px-2.5 py-1 inline-block mb-3">
            Est. 2024 • Mumbai
          </span>
          <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.9] max-w-4xl">
            Not A Thrift Warehouse. Not A Luxury Snob.
          </h1>
        </div>
      </section>

      {/* Story + Studio Photo */}
      <section className="border-b-2 border-ink py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl uppercase">
              Built for people who hate digging through 500 polyester shirts to find one good jacket.
            </h2>
            <p className="font-sans text-base leading-relaxed text-ink/90">
              Aesthetic Zone started out of a two-room Bandra flat with three garment racks, a steamer, and a measuring tape. We wanted a resale store that felt like borrowing from a friend with a ridiculous archive—zero mystery sizing, zero inflated hypebeast tax, and zero fast-fashion filler.
            </p>
            <p className="font-sans text-base leading-relaxed text-ink/90">
              Every Thursday at 7 PM IST, we drop 20 to 30 hand-picked 1-of-1 pieces. Everything is laundered, flat-measured in inches, and graded honestly so you know what arrives at your door before you even cut the tape.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase px-6 py-3.5 bg-ink text-bone border-2 border-ink shadow-brutal hover:bg-tomato hover:text-ink transition-colors"
              >
                Browse Current Drop <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-2 border-ink bg-bone p-3 shadow-brutal rotate-1">
              <div className="aspect-[4/3] overflow-hidden border border-ink grain-overlay">
                <img
                  src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
                  alt="Curated vintage clothing racks inside the Aesthetic Zone studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-xs uppercase pt-2.5 flex justify-between">
                <span>Bandra West Studio</span>
                <span>Open Sat–Sun</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-12 sm:py-16 bg-bone-dim">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-4xl uppercase mb-8">House Rules</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Real Measurements Only',
                copy: 'Vintage tags lie. A 1995 Large fits nothing like a 2025 Large, so we measure pit-to-pit, length, and waist flat on every piece.',
                bg: 'bg-bone',
              },
              {
                title: 'Honest Grading',
                copy: 'Grade A means crisp. Grade B means soft character. Worn-in means honest patina, paint flecks, or fade—priced accordingly.',
                bg: 'bg-mustard',
              },
              {
                title: 'Plastic-Free Dispatch',
                copy: 'Your order ships in recycled kraft mailers sealed with paper tape. Good clothes should not come wrapped in three layers of polybags.',
                bg: 'bg-sage',
              },
            ].map((val) => (
              <div
                key={val.title}
                className={`${val.bg} border-2 border-ink p-6 shadow-brutal space-y-2`}
              >
                <h3 className="font-display text-2xl uppercase">{val.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-ink/90">
                  {val.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
