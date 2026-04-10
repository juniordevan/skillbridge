import { motion } from 'motion/react';
import { BrainCircuit, Megaphone, Lightbulb, Banknote, Smile, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SimulationPage() {
  return (
    <div className="pt-24 pb-12 px-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Simulation Canvas */}
      <section className="lg:col-span-8 space-y-8">
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider">
            <BrainCircuit className="w-4 h-4" /> Active Simulation
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary">Skenario: Launch Campaign (Digital Marketing)</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed max-w-3xl">
            You have been appointed as the Junior Campaign Manager for <span className="font-bold text-primary">Aura Smart Watch</span>. The objective is to penetrate the Gen-Z market with their new "Zenith" model which focuses on mental wellness and sleep tracking.
          </p>
        </header>

        <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Lightbulb className="w-32 h-32" />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 text-primary font-bold">
              <Megaphone className="w-5 h-5" />
              <span className="uppercase tracking-widest text-sm">The Challenge</span>
            </div>
            <blockquote className="text-2xl font-semibold italic text-on-surface leading-snug">
              "Kita butuh engagement instan tapi tetap menjaga budget efisiensi. Apa langkah pertamamu?"
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {[
            { id: 'A', title: 'Broad Campaign (Video Focus)', desc: 'Deploy high-production cinematic ads across YouTube and Instagram Reels to maximize brand awareness and reach.' },
            { id: 'B', title: 'Micro-Influencer Seeding', desc: 'Partner with 50 niche wellness and tech influencers for authentic reviews and community-driven engagement.' },
            { id: 'C', title: 'Retargeting Priority', desc: 'Focus budget on users who have visited the Aura landing page but haven\'t converted, using dynamic catalog ads.' }
          ].map((choice) => (
            <Link 
              key={choice.id}
              to="/insights"
              className="flex items-start gap-6 p-6 text-left bg-surface-container-lowest hover:bg-white border-2 border-transparent hover:border-primary/20 no-line-shadow rounded-xl transition-all group active:scale-[0.98]"
            >
              <div className="h-12 w-12 shrink-0 flex items-center justify-center rounded-lg bg-surface-container-high text-primary font-bold text-xl group-hover:bg-primary group-hover:text-white transition-colors">
                {choice.id}
              </div>
              <div>
                <h3 className="text-lg font-bold text-primary mb-1">{choice.title}</h3>
                <p className="text-on-surface-variant text-sm">{choice.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Right Column: Dashboard & Status */}
      <aside className="lg:col-span-4 space-y-6">
        <div className="bg-surface-container p-8 rounded-xl flex flex-col items-center text-center">
          <div className="relative mb-6">
            <svg className="w-32 h-32 transform -rotate-90">
              <circle className="text-surface-container-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
              <circle className="text-secondary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="291.5" strokeWidth="8"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center rotate-90">
              <span className="text-2xl font-extrabold text-primary">20%</span>
            </div>
          </div>
          <h4 className="font-bold text-primary mb-1">Step 1 of 5</h4>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">Strategic Planning</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="bg-surface-container-high p-6 rounded-xl space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-on-surface-variant flex items-center gap-2">
                <Banknote className="w-4 h-4" /> Budget Remaining
              </span>
              <span className="text-sm font-bold text-primary">$12,450</span>
            </div>
            <div className="h-2 w-full bg-outline-variant/30 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-4/5"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-high p-6 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-on-surface-variant block mb-2">Exp. ROAS</span>
              <div className="text-2xl font-bold text-primary">3.2x</div>
            </div>
            <div className="bg-surface-container-high p-6 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-on-surface-variant block mb-2">Sentiment</span>
              <div className="text-2xl font-bold text-secondary flex items-center gap-1">
                Neutral <Smile className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="bg-primary p-6 rounded-xl text-on-primary flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase font-bold opacity-70 mb-1">System Status</p>
              <p className="font-bold text-lg">Simulation Engine Active</p>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden aspect-video">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOSRajsquRWRJztfIQPUlQobjHfzTOyfUsOXgtRXqysp2JsAVNDVjq0EHAWWG9IkqjewFO1e5BiFDGSRVkLLJXxkQiduzI1pz4x7Jp6e13WGnoQbWEZEtn6tEUPnntgMaA-jVsIBb2s76AdgH_cDN8AYlUQD77SEFv1sMZl5pLeGD9fqVx4D1kSPcyH_Bx3t50bXciJV0CJY3Yc1g-x40bZy3u7qn6r7GAG3NRvFO9GU0tsNHL0KfEsgK--Os-Fojpfm1V06OQWs0"
            referrerPolicy="no-referrer"
          />
        </div>
      </aside>
    </div>
  );
}
