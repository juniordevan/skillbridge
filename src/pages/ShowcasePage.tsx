import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, ExternalLink, User, Image as ImageIcon, X, Loader2 } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

interface Portfolio {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  price?: string;
  link: string;
  createdAt: any;
}

export default function ShowcasePage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  
  const categories = [
    { name: 'All', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop' },
    { name: 'UI/UX Desain', img: 'https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?w=100&h=100&fit=crop' },
    { name: 'Editing Video', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=100&h=100&fit=crop' },
    { name: 'Coding', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=100&h=100&fit=crop' },
    { name: 'Hosting', img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?w=100&h=100&fit=crop' },
    { name: 'Digital Marketing', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop' },
    { name: 'Content Creation', img: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=100&h=100&fit=crop' },
  ];

  // Form state
  const [newPortfolio, setNewPortfolio] = useState({
    title: '',
    description: '',
    imageUrl: '',
    category: 'UI/UX Design',
    price: '',
    link: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedPortfolio, setSelectedPortfolio] = useState<Portfolio | null>(null);
  const [orderNote, setOrderNote] = useState('');

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !selectedPortfolio) return;
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'orders'), {
        portfolioId: selectedPortfolio.id,
        portfolioTitle: selectedPortfolio.title,
        sellerId: selectedPortfolio.userId,
        sellerName: selectedPortfolio.userName,
        buyerId: currentUser.uid,
        buyerName: currentUser.displayName || 'Anonymous',
        buyerEmail: currentUser.email,
        price: selectedPortfolio.price || 'N/A',
        note: orderNote,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setIsOrderModalOpen(false);
      setOrderNote('');
      setSelectedPortfolio(null);
      alert('Pesanan berhasil dikirim! Penjual akan segera menghubungi Anda.');
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    const q = query(collection(db, 'showcase'), orderBy('createdAt', 'desc'));
    const unsubscribeData = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Portfolio[];
      setPortfolios(items);
      setLoading(false);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeData();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'showcase'), {
        ...newPortfolio,
        userId: currentUser.uid,
        userName: currentUser.displayName || 'Anonymous',
        userPhoto: currentUser.photoURL || '',
        createdAt: serverTimestamp()
      });
      setIsModalOpen(false);
      setNewPortfolio({
        title: '',
        description: '',
        imageUrl: '',
        category: 'UI/UX Design',
        price: '',
        link: ''
      });
    } catch (error) {
      console.error('Error adding portfolio:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredPortfolios = portfolios.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.userName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto space-y-12">
      {/* Header Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">Showcase Jasa & Portofolio</h1>
        <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">
          Temukan jasa profesional atau pamerkan hasil kerja terbaikmu. Dari UI/UX hingga Video Editing, semua ada di sini.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-4">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
            <input 
              type="text" 
              placeholder="Cari jasa desain, figma, atau nama..." 
              className="w-full pl-10 pr-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {currentUser && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-on-primary rounded-xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all w-full md:w-auto justify-center"
            >
              <Plus className="w-5 h-5" /> Tambah Portofolio
            </button>
          )}
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap justify-center gap-3 pt-6">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all active:scale-95 ${
                selectedCategory === cat.name 
                ? 'bg-primary text-on-primary border-primary shadow-md' 
                : 'bg-surface-container-lowest text-on-surface border-outline-variant/20 hover:border-primary/50'
              }`}
            >
              {cat.img && (
                <img src={cat.img} alt={cat.name} className="w-6 h-6 rounded-md object-cover" />
              )}
              <span className="text-sm font-bold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Grid Section */}
      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredPortfolios.map((portfolio) => (
              <motion.div 
                key={portfolio.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-video relative overflow-hidden bg-surface-container">
                  <img 
                    src={portfolio.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'} 
                    alt={portfolio.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800';
                    }}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">
                    {portfolio.category}
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="text-xl font-bold text-primary line-clamp-1">{portfolio.title}</h3>
                      {portfolio.price && (
                        <span className="shrink-0 px-2 py-1 bg-secondary/10 text-secondary text-[10px] font-bold rounded">
                          {portfolio.price}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-on-surface-variant line-clamp-2 mt-1">{portfolio.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                    <div className="flex items-center gap-2">
                      {portfolio.userPhoto ? (
                        <img src={portfolio.userPhoto} alt={portfolio.userName} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center">
                          <User className="w-4 h-4 text-on-surface-variant" />
                        </div>
                      )}
                      <span className="text-xs font-semibold text-on-surface">{portfolio.userName}</span>
                    </div>
                    <button 
                      onClick={() => {
                        if (!currentUser) {
                          alert('Silakan login terlebih dahulu untuk melakukan pemesanan.');
                          return;
                        }
                        setSelectedPortfolio(portfolio);
                        setIsOrderModalOpen(true);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/90 transition-all active:scale-95"
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredPortfolios.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="w-20 h-20 bg-surface-container rounded-full flex items-center justify-center mx-auto text-on-surface-variant/30">
            <Search className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-on-surface">Tidak ada portofolio ditemukan</h3>
          <p className="text-on-surface-variant">Coba ubah kata kunci pencarian Anda.</p>
        </div>
      )}

      {/* Add Portfolio Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-primary">Tambah Portofolio</h2>
                  <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Judul Proyek</label>
                    <input 
                      required
                      type="text" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="Contoh: Campaign Zenith Smartwatch"
                      value={newPortfolio.title}
                      onChange={(e) => setNewPortfolio({...newPortfolio, title: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Deskripsi</label>
                    <textarea 
                      required
                      rows={3}
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Ceritakan sedikit tentang proyek ini..."
                      value={newPortfolio.description}
                      onChange={(e) => setNewPortfolio({...newPortfolio, description: e.target.value})}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Kategori</label>
                      <select 
                        className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                        value={newPortfolio.category}
                        onChange={(e) => setNewPortfolio({...newPortfolio, category: e.target.value})}
                      >
                        <option>UI/UX Desain</option>
                        <option>Editing Video</option>
                        <option>Coding</option>
                        <option>Hosting</option>
                        <option>Digital Marketing</option>
                        <option>Content Creation</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Harga / Rate (Opsional)</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                        placeholder="Contoh: Rp 500k / Proyek"
                        value={newPortfolio.price}
                        onChange={(e) => setNewPortfolio({...newPortfolio, price: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Link Proyek / Portfolio (Opsional)</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="https://..."
                      value={newPortfolio.link}
                      onChange={(e) => setNewPortfolio({...newPortfolio, link: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">URL Gambar Sampul</label>
                    <input 
                      type="url" 
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary"
                      placeholder="https://images.unsplash.com/..."
                      value={newPortfolio.imageUrl}
                      onChange={(e) => setNewPortfolio({...newPortfolio, imageUrl: e.target.value})}
                    />
                  </div>
                  
                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Publikasikan Portofolio'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Order Modal */}
      <AnimatePresence>
        {isOrderModalOpen && selectedPortfolio && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOrderModalOpen(false)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-primary">Konfirmasi Pesanan</h2>
                  <button onClick={() => setIsOrderModalOpen(false)} className="p-2 hover:bg-surface-container rounded-full transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex gap-4 p-4 bg-surface-container rounded-2xl">
                  <img src={selectedPortfolio.imageUrl} alt="" className="w-20 h-20 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-bold text-primary">{selectedPortfolio.title}</h3>
                    <p className="text-sm text-on-surface-variant">{selectedPortfolio.userName}</p>
                    <p className="text-lg font-black text-secondary mt-1">{selectedPortfolio.price || 'Harga N/A'}</p>
                  </div>
                </div>

                <form onSubmit={handleOrder} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Catatan untuk Penjual</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 bg-surface-container rounded-xl border-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Tuliskan detail kebutuhan Anda atau pertanyaan..."
                      value={orderNote}
                      onChange={(e) => setOrderNote(e.target.value)}
                    />
                  </div>
                  
                  <div className="bg-secondary/5 p-4 rounded-xl border border-secondary/10">
                    <p className="text-xs text-secondary font-medium leading-relaxed">
                      * Dengan menekan tombol di bawah, Anda akan mengirimkan permintaan pesanan kepada penjual. Penjual akan menghubungi Anda melalui email atau platform ini untuk langkah selanjutnya.
                    </p>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    type="submit" 
                    className="w-full py-4 bg-primary text-on-primary rounded-xl font-bold shadow-lg hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Kirim Pesanan Sekarang'}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
