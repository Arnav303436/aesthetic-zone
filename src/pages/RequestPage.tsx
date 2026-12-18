import { useState } from 'react';
import { CheckCircle2, Search, BellRing, PackageCheck } from 'lucide-react';

export function RequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    contact: '',
    category: 'Denim',
    pieceName: '',
    size: 'M',
    budget: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-bone min-h-screen">
      {/* Header */}
      <section className="border-b-2 border-ink bg-sage py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="font-mono text-xs font-bold uppercase bg-bone border-2 border-ink px-2.5 py-1 inline-block mb-3">
            Drop 10 Sourcing
          </span>
          <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.9] max-w-3xl">
            Request A Piece For Next Drop.
          </h1>
          <p className="font-sans text-base sm:text-lg max-w-xl mt-4 text-ink/90">
            Looking for a specific silhouette, wash, or outerwear cut? Tell us what should make the next Aesthetic Zone drop and get first access when it lands.
          </p>
        </div>
      </section>

      {/* Explainer Steps */}
      <section className="border-b-2 border-ink bg-bone-dim py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Search,
              step: '01 / Drop Your Spec',
              title: 'Tell us the cut',
              text: 'Share the brand, silhouette, colorway, and size you are hunting for—whether it is 14oz straight denim or a cropped canvas jacket.',
            },
            {
              icon: BellRing,
              step: '02 / Early Ping',
              title: '24h early access',
              text: 'If your requested piece makes our next monthly pull, we ping you on Instagram or email 24 hours before the public drop.',
            },
            {
              icon: PackageCheck,
              step: '03 / Crisp Dispatch',
              title: 'Measured & shipped',
              text: 'Every piece arrives brand new, flat-measured, and packed plastic-free from our Mumbai studio within 48 hours.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-bone border-2 border-ink p-6 shadow-brutal space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase bg-mustard border border-ink px-2 py-0.5">
                    {item.step}
                  </span>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-display text-2xl uppercase">{item.title}</h2>
                <p className="font-sans text-sm text-ink/85 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Request Form */}
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <div className="border-2 border-ink bg-mustard p-8 shadow-brutal text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto" />
              <h2 className="font-display text-4xl uppercase">Request Logged!</h2>
              <p className="font-sans text-base max-w-md mx-auto">
                Got it, {form.name || 'friend'}. We added your request to the Drop 10 sourcing sheet and will ping{' '}
                <span className="font-mono font-bold">{form.contact}</span> if it lands.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    contact: '',
                    category: 'Denim',
                    pieceName: '',
                    size: 'M',
                    budget: '',
                    notes: '',
                  });
                }}
                className="font-mono text-xs font-bold uppercase px-5 py-3 bg-ink text-bone border-2 border-ink"
              >
                Request Another Piece
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border-2 border-ink bg-bone p-6 sm:p-8 shadow-brutal space-y-5"
            >
              <div className="border-b-2 border-ink pb-3">
                <h2 className="font-display text-3xl uppercase">Source Request</h2>
                <p className="font-mono text-xs uppercase text-ink/70">
                  Demo form — no backend required
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="req-name" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="req-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Riya Sharma"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="req-contact" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Email or Instagram @ *
                  </label>
                  <input
                    id="req-contact"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="@riyafits or email"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="req-cat" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Category
                  </label>
                  <select
                    id="req-cat"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-mono text-xs font-bold uppercase"
                  >
                    <option>Denim</option>
                    <option>Jackets</option>
                    <option>Tees</option>
                    <option>Y2K</option>
                    <option>Vintage Sportswear</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="req-size" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Preferred Size
                  </label>
                  <select
                    id="req-size"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-mono text-xs font-bold uppercase"
                  >
                    <option>XS</option>
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                    <option>OS</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="req-item" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Piece / Silhouette *
                  </label>
                  <input
                    id="req-item"
                    type="text"
                    required
                    value={form.pieceName}
                    onChange={(e) => setForm({ ...form, pieceName: e.target.value })}
                    placeholder="e.g. Boxy Duck Canvas Jacket in Olive"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="req-budget" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Target Budget (₹)
                  </label>
                  <input
                    id="req-budget"
                    type="number"
                    min="500"
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="3500"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="req-notes" className="block font-mono text-xs font-bold uppercase mb-1.5">
                  Fit / Colorway / Reference Notes
                </label>
                <textarea
                  id="req-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Preferred chest/waist measurement, wash, or reference link..."
                  className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-tomato text-ink font-mono text-sm font-bold uppercase border-2 border-ink shadow-brutal hover:bg-mustard transition-colors"
              >
                Submit Source Request
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
