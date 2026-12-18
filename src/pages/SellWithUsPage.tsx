import { useState } from 'react';
import { CheckCircle2, Camera, Banknote, PackageCheck } from 'lucide-react';

export function SellWithUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    contact: '',
    category: 'Denim',
    brandAndItem: '',
    grade: 'A',
    askingPrice: '',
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
            Clean Out, Cash In
          </span>
          <h1 className="font-display text-5xl sm:text-7xl uppercase leading-[0.9] max-w-3xl">
            Sell Your Good Stuff To Us.
          </h1>
          <p className="font-sans text-base sm:text-lg max-w-xl mt-4 text-ink/90">
            Skip the lowball DMs and awkward meetups. If it fits the Aesthetic Zone rack, we buy it outright or give you 20% extra in store credit.
          </p>
        </div>
      </section>

      {/* Explainer Steps */}
      <section className="border-b-2 border-ink bg-bone-dim py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Camera,
              step: '01 / Send Details',
              title: 'Tell us what you have',
              text: 'Drop the brand, era, and condition below. Looking for 90s/Y2K denim, workwear, leather, single-stitch tees, and retro sportswear.',
            },
            {
              icon: Banknote,
              step: '02 / 24h Quote',
              title: 'Cash or +20% Credit',
              text: 'We reply within 24 hours with a flat buyout offer via UPI or +20% bonus if you want to trade for pieces on the site.',
            },
            {
              icon: PackageCheck,
              step: '03 / Free Pickup',
              title: 'We handle pickup',
              text: 'Accept the quote and we schedule a doorstep pickup anywhere in India. Payout lands the same day we inspect the box.',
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

      {/* Submission Form */}
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <div className="border-2 border-ink bg-mustard p-8 shadow-brutal text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 mx-auto" />
              <h2 className="font-display text-4xl uppercase">Pitch Received!</h2>
              <p className="font-sans text-base max-w-md mx-auto">
                Thanks, {form.name || 'friend'}. Our buyers review submissions daily and will reach out on{' '}
                <span className="font-mono font-bold">{form.contact}</span> within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    contact: '',
                    category: 'Denim',
                    brandAndItem: '',
                    grade: 'A',
                    askingPrice: '',
                    notes: '',
                  });
                }}
                className="font-mono text-xs font-bold uppercase px-5 py-3 bg-ink text-bone border-2 border-ink"
              >
                Submit Another Piece
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border-2 border-ink bg-bone p-6 sm:p-8 shadow-brutal space-y-5"
            >
              <div className="border-b-2 border-ink pb-3">
                <h2 className="font-display text-3xl uppercase">Item Submission</h2>
                <p className="font-mono text-xs uppercase text-ink/70">
                  Demo form — no backend required
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sell-name" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="sell-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Riya Sharma"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="sell-contact" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Email or Instagram @ *
                  </label>
                  <input
                    id="sell-contact"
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
                  <label htmlFor="sell-cat" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Category
                  </label>
                  <select
                    id="sell-cat"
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
                  <label htmlFor="sell-grade" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Honest Condition
                  </label>
                  <select
                    id="sell-grade"
                    value={form.grade}
                    onChange={(e) => setForm({ ...form, grade: e.target.value })}
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-mono text-xs font-bold uppercase"
                  >
                    <option value="A">Grade A (Crisp / Like New)</option>
                    <option value="B">Grade B (Light Vintage Wear)</option>
                    <option value="Worn-in">Worn-in (Distressed / Patina)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label htmlFor="sell-item" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Brand &amp; Item Name *
                  </label>
                  <input
                    id="sell-item"
                    type="text"
                    required
                    value={form.brandAndItem}
                    onChange={(e) => setForm({ ...form, brandAndItem: e.target.value })}
                    placeholder="e.g. 90s Levi's 550 Relaxed Jean, Size 32"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="sell-price" className="block font-mono text-xs font-bold uppercase mb-1.5">
                    Target Price (₹)
                  </label>
                  <input
                    id="sell-price"
                    type="number"
                    min="200"
                    value={form.askingPrice}
                    onChange={(e) => setForm({ ...form, askingPrice: e.target.value })}
                    placeholder="1800"
                    className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-mono text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sell-notes" className="block font-mono text-xs font-bold uppercase mb-1.5">
                  Flaws / Measurements / Notes
                </label>
                <textarea
                  id="sell-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any fading, pinholes, or Google Drive photo link..."
                  className="w-full border-2 border-ink bg-bone px-3 py-2.5 font-sans text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-tomato text-ink font-mono text-sm font-bold uppercase border-2 border-ink shadow-brutal hover:bg-mustard transition-colors"
              >
                Send For Quote
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
