import { motion } from 'motion/react';
import { Edit3, BarChart3, School, Briefcase, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function InsightsPage() {
  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-container p-12 text-on-primary">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3KalQfWjWCGuuCv8ReIwJ60kNOgFEgBN9biUfO-GdrfMdz-3FZ2sKMrjlC1mjJVEzDyfcmztlIvS47UkwamJWrdtUKp_7vhqPpK6SFkRxBM2OTJ5JKu3cA28gO3RrSiz5bYGWhOGRlKeR3Ey2Dy4PNMXuWagwsjMnDu3PypsRqouDxoGaR5D6YwajRdBnGETUFVKGnLg3QzYFcATcv0S87OgrxE7wRZIn6lUk5XkxdrHQu_8Nw60TWHcBv5xVZQ56uNxUMKWCVPg"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold mb-4 uppercase tracking-wider">Analysis Complete</span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Hasil Simulasi: Digital Marketer</h1>
          <p className="text-on-primary/80 text-lg leading-relaxed">
            We've curated your performance data against current market demands. Here's how you bridge the gap between your current expertise and the professional benchmark.
          </p>
        </div>
      </section>

      {/* Insights Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Skill Proficiency Map */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/10">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-primary">Skill Proficiency Map</h2>
              <p className="text-on-surface-variant text-sm mt-1">Comparing Your Profile vs. Market Benchmark</p>
            </div>
            <div className="flex gap-4 text-xs font-semibold">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary"></span> Your Profile</div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-secondary"></span> Market Benchmark</div>
            </div>
          </div>
          <div className="relative aspect-[16/9] flex items-center justify-center radar-grid rounded-xl bg-surface-container-low/50 overflow-hidden">
            <svg className="w-full h-full max-w-md opacity-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" fill="none" r="45" stroke="#c6c5d4" strokeDasharray="2 2" strokeWidth="0.5"></circle>
              <circle cx="50" cy="50" fill="none" r="30" stroke="#c6c5d4" strokeDasharray="2 2" strokeWidth="0.5"></circle>
              <circle cx="50" cy="50" fill="none" r="15" stroke="#c6c5d4" strokeDasharray="2 2" strokeWidth="0.5"></circle>
              <line stroke="#c6c5d4" strokeWidth="0.5" x1="50" x2="50" y1="5" y2="95"></line>
              <line stroke="#c6c5d4" strokeWidth="0.5" x1="5" x2="95" y1="50" y2="50"></line>
              <text className="text-[4px] font-bold fill-primary" textAnchor="middle" x="50" y="8">STRATEGY</text>
              <text className="text-[4px] font-bold fill-primary" textAnchor="start" x="92" y="52">ANALYTICS</text>
              <text className="text-[4px] font-bold fill-primary" textAnchor="middle" x="50" y="96">ADS</text>
              <text className="text-[4px] font-bold fill-primary" textAnchor="end" x="8" y="52">SEO</text>
              <text className="text-[4px] font-bold fill-primary" textAnchor="start" x="80" y="20">CONTENT</text>
              <polygon fill="rgba(0, 106, 106, 0.1)" points="50,15 85,35 75,75 25,75 15,35" stroke="#006a6a" strokeWidth="1"></polygon>
              <polygon fill="rgba(0, 6, 102, 0.2)" points="50,25 70,50 60,80 30,65 40,30" stroke="#000666" strokeWidth="1.5"></polygon>
            </svg>
          </div>
        </div>

        {/* Career Fit Score */}
        <div className="bg-surface-container rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold text-primary mb-2">Career Fit Score</h2>
            <p className="text-on-surface-variant text-sm mb-6">Alignment with Digital Marketer role</p>
          </div>
          <div className="flex flex-col items-center py-8">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90">
                <circle className="text-surface-container-highest" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-primary" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeDasharray="440" strokeDashoffset="110" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black text-primary">75%</span>
                <span className="text-xs font-bold text-on-surface-variant uppercase tracking-tighter">Strong Match</span>
              </div>
            </div>
          </div>
          <div className="mt-4 p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
            <p className="text-sm leading-relaxed text-on-surface-variant italic">
              "Strong aptitude in strategy and basic content creation. Significant potential in analytical roles if data interpretation skills are further honed."
            </p>
          </div>
        </div>
      </div>

      {/* The Gap Section */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-primary">The Gap</h2>
          <p className="text-on-surface-variant text-sm">Critical areas needing attention for market readiness</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Copywriting', desc: 'Essential for high-conversion ad campaigns', icon: Edit3 },
            { title: 'Advanced SEO', desc: 'Gap identified in technical site architecture', icon: BarChart3 }
          ].map((gap) => (
            <div key={gap.title} className="flex items-center justify-between p-6 bg-surface-container-low rounded-2xl group hover:bg-surface-container-highest transition-colors">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <gap.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-on-surface">{gap.title}</h3>
                  <p className="text-xs text-on-surface-variant">{gap.desc}</p>
                </div>
              </div>
              <Link to="/learning" className="px-4 py-2 bg-primary text-on-primary text-xs font-bold rounded-lg shadow-sm hover:scale-105 active:scale-95 transition-all">Learn Now</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="flex flex-col md:flex-row gap-6 pt-6">
        <Link to="/learning" className="flex-1 group relative overflow-hidden flex items-center justify-between px-10 py-8 bg-primary rounded-2xl text-on-primary shadow-xl hover:-translate-y-1 transition-all">
          <div className="relative z-10 text-left">
            <span className="text-white/60 text-xs font-bold uppercase tracking-widest block mb-2">Bridge the gap</span>
            <h3 className="text-2xl font-bold">Start Learning these skills</h3>
          </div>
          <School className="w-10 h-10 opacity-50 group-hover:opacity-100 transition-opacity" />
        </Link>
        <Link to="/jobs" className="flex-1 group relative overflow-hidden flex items-center justify-between px-10 py-8 bg-secondary-container rounded-2xl text-on-secondary-container shadow-lg hover:-translate-y-1 transition-all">
          <div className="relative z-10 text-left">
            <span className="text-on-secondary-container/60 text-xs font-bold uppercase tracking-widest block mb-2">Apply now</span>
            <h3 className="text-2xl font-bold">View Matching Jobs</h3>
          </div>
          <Briefcase className="w-10 h-10 opacity-50 group-hover:opacity-100 transition-opacity" />
        </Link>
      </section>

      {/* Mentor Section */}
      <section className="bg-surface-container-highest rounded-2xl p-10 flex flex-col md:flex-row items-center gap-12 border border-outline-variant/10">
        <div className="flex -space-x-4">
          {[
            'https://lh3.googleusercontent.com/aida-public/AB6AXuAUScBhdhFrP2tTIRKLlu5qRxqSU2z7n93O0k4qkN-82c2sd4DXdalK8Zo_6Q-XWeVLJL8p-53GlKVFN5Ate51YWfGWLBZCa_IPfQA2CNpGpOzVxlYMGt4YdGzQRbmf_4FsR9q-YxW9ZCc4TKE7rp7cCM5kmx-J85xFA4tl4CYbY-bWUe6mFFDT0VD6AKCov2TvI8njnUBKHQ_HFcxKJImEqRgooc0VgqdTw-jpe4Z0tEaYdtDPEk95VKuj9ObmVcCSyJ7Yf6PW2uU',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCRx02YWAgKZ-VOO8tHCeuWijfz4tpY4ylhRMWDA-blhC5VGHZhskqr96yk9QeSZgrbLFBHEWC6FDnhA4CTB93txPGz0Ku9YX-00onwGHNTJwOJ_onGHp-1O9IiDP4wHxKJtnV6zFogb-jvP7rsXkUTua7mWlpFQrt9bmJgpJXHy-8FbohbEzN1w1pKkDVAV2UYDq54XTCJ6gsr1htlhEM2XhCRHQNwRWva-YetuvDf9a6cCG0V_uN8gQaHVB-okT1QWfuvzd8Tx94',
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCW3E9dX2jas9GT51GX08MnTdCFr56SEDy9NMhqy6O3m_vaibp-ATnepTask74bIOfgHVArxGZ1jpUbUEdkkaHBkQh9EwumKiY8_qqsvvMDjQEQWHl7tFrmJoGij8f68URJSDgMDtlp5E1_W6s9BwKezLYTn2a99m_rNdcgn92fdfBzggKWTDYt4clrskaxnwdneLM6uFIcTpexJiC5PSLXQMfOdfBzbhCPU16gZ4jHO_tNGpo_zLM9DLpzQKgH75HNakPaGDTSTgA'
          ].map((src, i) => (
            <img key={i} className="w-20 h-20 rounded-full border-4 border-surface-container-highest object-cover shadow-lg" src={src} referrerPolicy="no-referrer" />
          ))}
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-primary mb-2">Connect with experts who've walked the path</h2>
          <p className="text-on-surface-variant max-w-xl">Get personalized career advice and shortcut your learning curve with curated 1-on-1 mentorship from industry leaders.</p>
        </div>
        <button className="whitespace-nowrap px-8 py-4 bg-surface-container-lowest border-2 border-primary text-primary font-bold rounded-2xl hover:bg-primary hover:text-on-primary transition-all active:scale-95">
          Book a Consultation
        </button>
      </section>
    </div>
  );
}
