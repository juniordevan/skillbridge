import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MapPin, Briefcase, Clock, DollarSign, Filter, ChevronRight, Building2, Star, Loader2 } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  salary: string;
  postedDate: string;
  description: string;
  tags: string[];
  featured?: boolean;
}

const JOBS_DATA: Job[] = [
  {
    id: '1',
    title: 'Senior UI/UX Designer',
    company: 'Zenith Tech Solutions',
    logo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=100&h=100&fit=crop',
    location: 'Jakarta (Remote)',
    type: 'Full-time',
    salary: 'Rp 15jt - 25jt',
    postedDate: '2 hari yang lalu',
    description: 'Kami mencari desainer berbakat untuk memimpin visi visual produk SaaS kami. Anda akan bertanggung jawab atas user research, wireframing, dan high-fidelity prototyping.',
    tags: ['Figma', 'Prototyping', 'User Research'],
    featured: true
  },
  {
    id: '2',
    title: 'Frontend Developer (React)',
    company: 'CloudBridge Indonesia',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop',
    location: 'Bandung',
    type: 'Full-time',
    salary: 'Rp 12jt - 18jt',
    postedDate: '5 jam yang lalu',
    description: 'Bergabunglah dengan tim engineering kami untuk membangun dashboard analitik yang responsif dan performan tinggi menggunakan React dan Tailwind CSS.',
    tags: ['React', 'TypeScript', 'Tailwind'],
    featured: true
  },
  {
    id: '3',
    title: 'Video Editor & Motion Designer',
    company: 'Creative Pulse Media',
    logo: 'https://images.unsplash.com/photo-1573164773711-7142797efb59?w=100&h=100&fit=crop',
    location: 'Surabaya',
    type: 'Contract',
    salary: 'Rp 8jt - 12jt',
    postedDate: '1 hari yang lalu',
    description: 'Dibutuhkan editor video kreatif untuk menangani konten media sosial dan iklan komersial. Keahlian di Premiere Pro dan After Effects sangat diutamakan.',
    tags: ['Premiere Pro', 'After Effects', 'Motion'],
  },
  {
    id: '4',
    title: 'Product Data Analyst',
    company: 'FinGo Fintech',
    logo: 'https://images.unsplash.com/photo-1551288049-bbda38a5f9a2?w=100&h=100&fit=crop',
    location: 'Jakarta Selatan',
    type: 'Full-time',
    salary: 'Rp 10jt - 15jt',
    postedDate: '3 hari yang lalu',
    description: 'Bantu kami mengambil keputusan berbasis data. Anda akan menganalisis perilaku pengguna dan memberikan insight untuk pengembangan fitur produk.',
    tags: ['SQL', 'Python', 'Tableau'],
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'SecureNet Systems',
    logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=100&h=100&fit=crop',
    location: 'Remote',
    type: 'Full-time',
    salary: 'Rp 20jt - 30jt',
    postedDate: '1 minggu yang lalu',
    description: 'Kelola infrastruktur cloud kami yang berkembang. Pengalaman dengan AWS, Docker, dan Kubernetes sangat dibutuhkan.',
    tags: ['AWS', 'Docker', 'Kubernetes'],
  },
  {
    id: '6',
    title: 'Junior Graphic Designer',
    company: 'Studio Warna',
    logo: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=100&h=100&fit=crop',
    location: 'Yogyakarta',
    type: 'Internship',
    salary: 'Rp 3jt - 5jt',
    postedDate: '4 hari yang lalu',
    description: 'Kesempatan belajar bagi desainer muda untuk berkontribusi pada proyek branding dan aset digital klien kami.',
    tags: ['Photoshop', 'Illustrator', 'Branding'],
  },
  {
    id: '7',
    title: 'Freelance UI Designer',
    company: 'DesignFlow Studio',
    logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100&h=100&fit=crop',
    location: 'Remote',
    type: 'Freelance',
    salary: 'Rp 5jt - 10jt / Proyek',
    postedDate: '12 jam yang lalu',
    description: 'Dibutuhkan UI Designer freelance untuk membantu proyek desain aplikasi mobile selama 2 bulan. Fokus pada pembuatan high-fidelity design dan design system.',
    tags: ['UI Design', 'Mobile App', 'Figma'],
  },
  {
    id: '8',
    title: 'Freelance Content Writer',
    company: 'TechInsight Blog',
    logo: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=100&h=100&fit=crop',
    location: 'Remote',
    type: 'Freelance',
    salary: 'Rp 500rb - 1jt / Artikel',
    postedDate: '2 hari yang lalu',
    description: 'Kami mencari penulis konten teknologi yang bisa menulis artikel mendalam tentang tren AI, Web3, dan Software Development.',
    tags: ['Content Writing', 'Tech', 'SEO'],
  }
];

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    portfolio: '',
    coverLetter: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`Lamaran Anda untuk posisi ${selectedJob?.title} di ${selectedJob?.company} telah berhasil dikirim!`);
      setIsApplying(false);
      setIsSubmitting(false);
      setApplicationForm({
        fullName: '',
        email: '',
        phone: '',
        portfolio: '',
        coverLetter: ''
      });
    }, 1500);
  };

  const filteredJobs = JOBS_DATA.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'All' || job.type === selectedType;
    return matchesSearch && matchesType;
  });

  const jobTypes = ['All', 'Full-time', 'Contract', 'Internship', 'Remote', 'Freelance'];

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-primary">
            Temukan Karier <span className="text-secondary">Impianmu.</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
            Ribuan lowongan kerja dari perusahaan teknologi terkemuka yang telah dikurasi khusus untuk profil SkillBridge Anda.
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="max-w-4xl mx-auto bg-surface-container-lowest p-2 rounded-2xl shadow-xl border border-outline-variant/10 flex flex-col md:flex-row gap-2">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
            <input 
              type="text" 
              placeholder="Cari posisi, perusahaan, atau skill..." 
              className="w-full pl-12 pr-4 py-4 bg-transparent border-none focus:ring-0 text-on-surface font-medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="h-10 w-px bg-outline-variant/20 hidden md:block self-center"></div>
          <div className="flex items-center gap-2 px-4 py-2 md:py-0">
            <Filter className="w-4 h-4 text-primary" />
            <select 
              className="bg-transparent border-none focus:ring-0 text-sm font-bold text-primary cursor-pointer"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {jobTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <button className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all active:scale-95">
            Cari Kerja
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Job List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-on-surface">
              {filteredJobs.length} Lowongan Tersedia
            </h2>
            <div className="flex gap-2">
              <span className="text-xs text-on-surface-variant font-medium">Urutkan:</span>
              <select className="text-xs font-bold text-primary bg-transparent border-none p-0 focus:ring-0 cursor-pointer">
                <option>Terbaru</option>
                <option>Gaji Tertinggi</option>
              </select>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setSelectedJob(job)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer group relative ${
                  selectedJob?.id === job.id 
                  ? 'bg-primary/5 border-primary shadow-md' 
                  : 'bg-surface-container-lowest border-outline-variant/10 hover:border-primary/30 hover:shadow-lg'
                }`}
              >
                {job.featured && (
                  <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-3 py-1 rounded-tr-2xl rounded-bl-xl text-[10px] font-bold tracking-widest uppercase flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" /> Featured
                  </div>
                )}
                
                <div className="flex gap-6">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-surface-container shrink-0 border border-outline-variant/10">
                    <img 
                      src={job.logo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop'} 
                      alt={job.company} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop';
                      }}
                    />
                  </div>
                  <div className="flex-grow space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">{job.title}</h3>
                        <p className="text-sm font-semibold text-on-surface-variant flex items-center gap-1">
                          <Building2 className="w-3 h-3" /> {job.company}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-primary">{job.salary}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant font-medium">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {job.type}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.postedDate}</span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      {job.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-surface-container text-on-surface-variant rounded text-[10px] font-bold uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredJobs.length === 0 && (
            <div className="text-center py-20 bg-surface-container-lowest rounded-3xl border border-dashed border-outline-variant/30">
              <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-on-surface">Tidak ada lowongan ditemukan</h3>
              <p className="text-on-surface-variant">Coba ubah kata kunci atau filter pencarian Anda.</p>
            </div>
          )}
        </div>

        {/* Job Detail Sidebar (Desktop) / Modal (Mobile) */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {selectedJob ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={selectedJob.id}
                className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant/10 shadow-xl space-y-8"
              >
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container mx-auto border border-outline-variant/10 shadow-inner">
                    <img 
                      src={selectedJob.logo || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop'} 
                      alt={selectedJob.company} 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop';
                      }}
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-primary">{selectedJob.title}</h2>
                    <p className="text-on-surface-variant font-bold">{selectedJob.company}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-surface-container rounded-2xl text-center">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Salary</p>
                    <p className="text-sm font-bold text-primary">{selectedJob.salary}</p>
                  </div>
                  <div className="p-4 bg-surface-container rounded-2xl text-center">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Type</p>
                    <p className="text-sm font-bold text-primary">{selectedJob.type}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-on-surface">Deskripsi Pekerjaan</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {selectedJob.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-on-surface">Keahlian yang Dibutuhkan</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => setIsApplying(true)}
                  className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  Lamar Sekarang <ChevronRight className="w-5 h-5" />
                </button>
                
                <p className="text-[10px] text-center text-on-surface-variant font-medium">
                  Diposting {selectedJob.postedDate} • 142 Pelamar
                </p>
              </motion.div>
            ) : (
              <div className="bg-surface-container-low p-12 rounded-3xl border border-dashed border-outline-variant/30 text-center space-y-4">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto opacity-30">
                  <Briefcase className="w-8 h-8" />
                </div>
                <p className="text-on-surface-variant font-medium">Pilih lowongan untuk melihat detail dan melamar.</p>
              </div>
            )}

            {/* Career Tips Card */}
            <div className="bg-secondary p-8 rounded-3xl text-on-secondary relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
              <h3 className="text-xl font-bold mb-2 relative z-10">Tingkatkan Peluangmu!</h3>
              <p className="text-sm opacity-80 mb-6 relative z-10">Selesaikan simulasi "Senior UI/UX Designer" untuk mendapatkan lencana verifikasi di profilmu.</p>
              <button className="px-6 py-3 bg-white text-secondary rounded-xl font-bold text-sm hover:shadow-lg transition-all relative z-10">
                Ikuti Simulasi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {isApplying && selectedJob && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApplying(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-primary">Formulir Lamaran</h2>
                    <p className="text-on-surface-variant font-medium">{selectedJob.title} @ {selectedJob.company}</p>
                  </div>
                  <button onClick={() => setIsApplying(false)} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleApply} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Nama Lengkap</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="Masukkan nama lengkap"
                      value={applicationForm.fullName}
                      onChange={(e) => setApplicationForm({...applicationForm, fullName: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Email</label>
                    <input 
                      required
                      type="email" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="email@contoh.com"
                      value={applicationForm.email}
                      onChange={(e) => setApplicationForm({...applicationForm, email: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Nomor Telepon</label>
                    <input 
                      required
                      type="tel" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="0812..."
                      value={applicationForm.phone}
                      onChange={(e) => setApplicationForm({...applicationForm, phone: e.target.value})}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Link Portofolio</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="https://behance.net/..."
                      value={applicationForm.portfolio}
                      onChange={(e) => setApplicationForm({...applicationForm, portfolio: e.target.value})}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Pesan / Cover Letter</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Ceritakan mengapa Anda cocok untuk posisi ini..."
                      value={applicationForm.coverLetter}
                      onChange={(e) => setApplicationForm({...applicationForm, coverLetter: e.target.value})}
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Unggah CV (PDF)</label>
                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-outline-variant border-dashed rounded-xl hover:border-primary transition-colors cursor-pointer">
                      <div className="space-y-1 text-center">
                        <div className="flex text-sm text-on-surface-variant">
                          <label className="relative cursor-pointer bg-transparent rounded-md font-medium text-primary hover:text-primary/80">
                            <span>Upload a file</span>
                            <input type="file" className="sr-only" accept=".pdf" />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-on-surface-variant/60">PDF up to 10MB</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 pt-4">
                    <button 
                      disabled={isSubmitting}
                      type="submit" 
                      className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Mengirim Lamaran...
                        </>
                      ) : (
                        'Kirim Lamaran Pekerjaan'
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function X(props: any) {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
