import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Lock, Quote, Search, Filter, BookOpen, Palette, Briefcase, TrendingUp, User as UserIcon, Award, Download, CheckCircle2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

const COURSES = [
  {
    id: '1',
    category: 'Marketing',
    title: 'Mastering Data-Driven Storytelling',
    desc: 'Synthesize raw analytical datasets into compelling strategic narratives that drive C-suite decision-making.',
    time: '45m',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    module: 'Module 1 • Active',
    featured: true,
    completed: true
  },
  {
    id: '2',
    category: 'Marketing',
    title: 'SEO Architecture 101',
    desc: 'Technical foundation for crawlers and semantic search dominance.',
    time: '3h 20m',
    module: 'Module 02',
    completed: true
  },
  {
    id: '3',
    category: 'Business',
    title: 'Strategic Financial Planning',
    desc: 'Master the art of budgeting, forecasting, and financial risk management for growing enterprises.',
    time: '4h 15m',
    module: 'Module 01',
    completed: false
  },
  {
    id: '4',
    category: 'Creative',
    title: 'Advanced Brand Identity',
    desc: 'Beyond logos: creating cohesive visual systems that resonate with modern audiences.',
    time: '5h 30m',
    module: 'Module 01',
    completed: false
  },
  {
    id: '5',
    category: 'Soft Skills',
    title: 'High-Stakes Negotiation',
    desc: 'Psychological frameworks and tactical empathy for complex business deals.',
    time: '2h 45m',
    module: 'Module 01',
    completed: true
  },
  {
    id: '6',
    category: 'Business',
    title: 'Agile Project Management',
    desc: 'Implementing Scrum and Kanban methodologies for high-velocity team performance.',
    time: '3h 10m',
    module: 'Module 02',
    completed: false
  }
];

const CATEGORIES = [
  { name: 'All', icon: BookOpen },
  { name: 'Marketing', icon: TrendingUp },
  { name: 'Business', icon: Briefcase },
  { name: 'Creative', icon: Palette },
  { name: 'Soft Skills', icon: UserIcon },
];

export default function LearningPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [userName, setUserName] = useState('Student');
  const [isGenerating, setIsGenerating] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserName(user.displayName || 'Student');
      }
    });
    return () => unsubscribe();
  }, []);

  const filteredCourses = COURSES.filter(course => {
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         course.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredCourse = COURSES.find(c => c.featured && (selectedCategory === 'All' || c.category === selectedCategory)) || filteredCourses[0];

  const downloadCertificate = (courseTitle: string) => {
    setIsGenerating(courseTitle);
    
    // Small delay to show loading state
    setTimeout(() => {
      const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Background
      doc.setFillColor(252, 252, 252);
      doc.rect(0, 0, pageWidth, pageHeight, 'F');

      // Border
      doc.setDrawColor(0, 106, 106); // Primary color
      doc.setLineWidth(2);
      doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
      doc.setLineWidth(0.5);
      doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

      // Header
      doc.setTextColor(0, 106, 106);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(40);
      doc.text('CERTIFICATE', pageWidth / 2, 45, { align: 'center' });
      
      doc.setFontSize(20);
      doc.setFont('helvetica', 'normal');
      doc.text('OF COMPLETION', pageWidth / 2, 55, { align: 'center' });

      // Body
      doc.setTextColor(60, 60, 60);
      doc.setFontSize(16);
      doc.text('This is to certify that', pageWidth / 2, 80, { align: 'center' });

      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(32);
      doc.text(userName.toUpperCase(), pageWidth / 2, 100, { align: 'center' });

      doc.setTextColor(60, 60, 60);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(16);
      doc.text('has successfully completed the course', pageWidth / 2, 115, { align: 'center' });

      doc.setTextColor(0, 106, 106);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(24);
      doc.text(courseTitle, pageWidth / 2, 130, { align: 'center' });

      doc.setTextColor(60, 60, 60);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(14);
      const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
      doc.text(`Issued on ${date}`, pageWidth / 2, 145, { align: 'center' });

      // Footer / Signatures
      doc.setDrawColor(200, 200, 200);
      doc.line(40, 175, 100, 175);
      doc.line(pageWidth - 100, 175, pageWidth - 40, 175);

      doc.setFontSize(10);
      doc.text('SkillBridge Academic Director', 70, 182, { align: 'center' });
      doc.text('Lead Industry Practitioner', pageWidth - 70, 182, { align: 'center' });

      // Logo Placeholder
      doc.setFillColor(0, 106, 106);
      doc.circle(pageWidth / 2, 175, 15, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.text('SB', pageWidth / 2, 177, { align: 'center' });

      doc.save(`Certificate-${courseTitle.replace(/\s+/g, '-')}.pdf`);
      setIsGenerating(null);
    }, 800);
  };

  return (
    <div className="pt-16">
      <header className="relative bg-gradient-to-br from-primary to-primary-container text-on-primary py-16 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-widest">Learning Hub</span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                {selectedCategory === 'All' ? 'Eksplorasi Pelatihan' : `Pelatihan ${selectedCategory}`}
              </h1>
              <p className="text-white/70 text-lg leading-relaxed max-w-xl">Kurasi pelatihan terbaik untuk menjembatani teori akademik dengan eksekusi industri yang nyata.</p>
            </div>
            <div className="bg-surface-container-lowest/10 backdrop-blur-md p-6 rounded-2xl w-full md:w-80 shadow-2xl">
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold">Progress Belajar</span>
                <span className="text-sm font-bold text-secondary">65% → 100%</span>
              </div>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[65%] shadow-[0_0_12px_rgba(0,106,106,0.5)] transition-all duration-1000"></div>
              </div>
              <p className="mt-3 text-[10px] text-white/60 uppercase tracking-wider font-bold">Goal: Career Mastery</p>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]"></div>
      </header>

      <section className="max-w-7xl mx-auto px-8 py-12">
        {/* Search and Category Filter */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12">
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all active:scale-95 ${
                  selectedCategory === cat.name 
                  ? 'bg-primary text-on-primary border-primary shadow-md' 
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant/20 hover:border-primary/50'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                <span className="text-sm font-bold">{cat.name}</span>
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/50" />
            <input 
              type="text" 
              placeholder="Cari materi..." 
              className="w-full pl-10 pr-4 py-2 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            {featuredCourse && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <span className="w-12 h-[2px] bg-secondary"></span>
                  <h2 className="text-2xl font-bold tracking-tight text-primary uppercase text-sm">Featured Course</h2>
                </div>

                <div className="group relative bg-surface-container-lowest p-6 rounded-3xl no-line-shadow overflow-hidden border-2 border-primary/5">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg">
                      <img 
                        className="w-full h-full object-cover" 
                        src={featuredCourse.img || 'https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=800'}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-primary shadow-xl">
                          <Play className="w-8 h-8 fill-current" />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-secondary uppercase tracking-widest bg-secondary-container px-2 py-1 rounded">{featuredCourse.module}</span>
                          <span className="text-xs text-on-surface-variant font-medium">{featuredCourse.time} duration</span>
                        </div>
                        {featuredCourse.completed && (
                          <div className="flex items-center gap-1 text-secondary">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-[10px] font-bold uppercase tracking-tighter">Completed</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-3xl font-extrabold leading-tight text-primary">{featuredCourse.title}</h3>
                      <p className="text-on-surface-variant text-sm leading-relaxed">{featuredCourse.desc}</p>
                      
                      <div className="flex flex-col gap-3">
                        <button className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold text-sm tracking-wide shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                          Resume Learning
                        </button>
                        {featuredCourse.completed && (
                          <button 
                            onClick={() => downloadCertificate(featuredCourse.title)}
                            disabled={isGenerating === featuredCourse.title}
                            className="w-full py-3 bg-secondary/10 text-secondary border border-secondary/20 rounded-xl font-bold text-xs tracking-wide hover:bg-secondary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                          >
                            {isGenerating === featuredCourse.title ? (
                              <>Generating...</>
                            ) : (
                              <>
                                <Download className="w-4 h-4" /> Unduh Sertifikat
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredCourses.filter(c => !c.featured || selectedCategory !== 'All').map((mod, i) => (
                  <motion.div 
                    key={mod.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-surface-container-low hover:bg-surface-container-highest transition-all p-6 rounded-2xl flex flex-col justify-between h-64 group cursor-pointer border border-transparent hover:border-primary/10"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-white rounded-lg shadow-sm">
                          <Play className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase">{mod.module}</span>
                          {mod.completed && (
                            <span className="text-[8px] font-black text-secondary bg-secondary-container/30 px-1.5 py-0.5 rounded uppercase tracking-tighter">Completed</span>
                          )}
                        </div>
                      </div>
                      <h4 className="text-xl font-bold text-primary mb-2">{mod.title}</h4>
                      <p className="text-xs text-on-surface-variant line-clamp-2">{mod.desc}</p>
                    </div>
                    
                    <div className="space-y-4">
                      {mod.completed && (
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadCertificate(mod.title);
                          }}
                          disabled={isGenerating === mod.title}
                          className="w-full py-2.5 bg-white text-secondary border border-secondary/20 rounded-lg font-bold text-[10px] uppercase tracking-widest hover:bg-secondary/5 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          {isGenerating === mod.title ? (
                            <>Generating...</>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5" /> Unduh Sertifikat
                            </>
                          )}
                        </button>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-secondary">{mod.time}</span>
                        <ArrowRight className="w-4 h-4 text-on-surface-variant group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredCourses.length === 0 && (
                <div className="col-span-full py-20 text-center">
                  <p className="text-on-surface-variant font-medium">Tidak ada materi ditemukan untuk kategori ini.</p>
                </div>
              )}

              <div className="border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center text-center p-6 h-64">
                <Lock className="w-8 h-8 text-outline-variant mb-3" />
                <p className="text-sm font-bold text-on-surface-variant/60 uppercase tracking-widest">More Coming Soon</p>
                <p className="text-xs text-on-surface-variant/40 mt-2 px-8">Materi baru sedang dikurasi oleh praktisi industri.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-8">
            <section className="bg-surface-container-high p-8 rounded-3xl">
              <h3 className="text-sm font-extrabold text-primary uppercase tracking-widest mb-8 flex items-center gap-2">
                <Award className="w-4 h-4" /> Sertifikat Saya
              </h3>
              <div className="space-y-4">
                {COURSES.filter(c => c.completed).slice(0, 3).map((course) => (
                  <div key={course.id} className="p-4 bg-white/50 rounded-2xl border border-primary/5 flex items-center justify-between group hover:bg-white transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-secondary-container rounded-xl flex items-center justify-center text-on-secondary-container">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">Verified Certificate</p>
                        <p className="text-xs font-bold text-primary line-clamp-1">{course.title}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => downloadCertificate(course.title)}
                      className="p-2 text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <p className="text-[10px] text-center text-on-surface-variant/60 font-medium pt-2 italic">
                  Selesaikan materi untuk mendapatkan sertifikat industri.
                </p>
              </div>
            </section>

            <section className="bg-surface-container-high p-8 rounded-3xl">
              <h3 className="text-sm font-extrabold text-primary uppercase tracking-widest mb-8 flex items-center gap-2">
                Skill Breakdown
              </h3>
              <div className="space-y-8">
                {[
                  { name: 'Leadership', val: 85, label: 'Advanced' },
                  { name: 'Strategic Thinking', val: 60 },
                  { name: 'Creative Direction', val: 40 }
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-on-surface">{skill.name}</span>
                      <span className={`text-[10px] font-bold ${skill.label ? 'text-on-secondary-container bg-secondary-container px-2 py-0.5 rounded' : 'text-on-surface-variant'}`}>
                        {skill.label || `${skill.val}%`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/50 rounded-full">
                      <div className="h-full bg-secondary rounded-full" style={{ width: `${skill.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-10 text-xs font-bold text-primary flex items-center justify-center gap-2 py-3 bg-white/40 hover:bg-white transition-colors rounded-xl border border-primary/5">
                View Detailed Report
              </button>
            </section>

            <section className="relative bg-primary text-on-primary p-8 rounded-3xl overflow-hidden shadow-xl">
              <Quote className="absolute -top-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-secondary-container mb-6">Insider Tip</h3>
              <blockquote className="text-lg font-semibold leading-relaxed mb-8 italic">
                "Keahlian teknis memang penting, tetapi kemampuan untuk beradaptasi dan memimpin di tengah ketidakpastian adalah apa yang membedakan profesional sejati."
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-secondary">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold">Amanda Rizky</p>
                  <p className="text-[10px] opacity-60 uppercase tracking-tight">COO at FutureScale</p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </section>
    </div>
  );
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
