import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Rocket, Loader2, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { auth, db } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { Link, useNavigate } from 'react-router-dom';

type Role = 'freelancer' | 'fresh_graduate' | 'startup' | null;

export default function RegisterPage() {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const roles = [
    { id: 'fresh_graduate', title: 'Fresh Graduate', icon: GraduationCap },
    { id: 'freelancer', title: 'Freelancer', icon: Briefcase },
    { id: 'startup', title: 'Startup / Recruiter', icon: Rocket }
  ];

  const handleGoogleSignIn = async () => {
    if (isLoading) return;
    if (!selectedRole) {
      setError('Silakan pilih peran terlebih dahulu.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        await setDoc(userDocRef, {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
          role: selectedRole,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
      } else {
        await setDoc(userDocRef, { 
          role: selectedRole,
          updatedAt: serverTimestamp() 
        }, { merge: true });
      }

      navigate('/');

    } catch (err: any) {
      console.error('Registration error:', err);
      if (err.code === 'auth/cancelled-popup-request') {
        setError('Proses masuk dibatalkan atau terganggu. Silakan coba lagi.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Popup diblokir oleh browser. Silakan izinkan popup untuk situs ini.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('Jendela masuk ditutup sebelum selesai. Silakan coba lagi.');
      } else {
        setError('Gagal mendaftar. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) {
      setError('Silakan pilih peran terlebih dahulu.');
      return;
    }
    setError('Pendaftaran manual sedang dalam pengembangan. Gunakan Google Sign-In untuk saat ini.');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left Side - Visual/Info */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden p-16 flex-col justify-between">
        <div className="absolute top-0 right-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-white rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-secondary rounded-full blur-[120px]"></div>
        </div>
        
        <Link to="/" className="relative z-10 flex items-center gap-2 text-on-primary font-black text-2xl tracking-tighter">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Rocket className="w-6 h-6 text-primary" />
          </div>
          SkillBridge
        </Link>

        <div className="relative z-10 space-y-6">
          <h2 className="text-6xl font-black text-on-primary leading-tight tracking-tight">
            Mulai Karier <br />Impianmu <span className="text-secondary">Sekarang.</span>
          </h2>
          <p className="text-on-primary/70 text-xl max-w-md leading-relaxed">
            Bergabunglah dengan 10,000+ talenta yang telah membuktikan skill mereka melalui simulasi kerja nyata.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-4 text-on-primary/50 text-sm font-medium">
          <span>© 2024 SkillBridge Academic Curator</span>
        </div>
      </div>

      {/* Right Side - Form (Left Aligned Content) */}
      <div className="flex-grow flex items-center justify-center p-8 lg:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md space-y-12"
        >
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest mb-8"
            >
              <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
            </button>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-black text-primary tracking-tight">Daftar Akun</h1>
              <p className="text-on-surface-variant text-lg">Lengkapi data diri untuk memulai perjalananmu.</p>
            </div>

            <form className="space-y-8" onSubmit={handleManualSubmit}>
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.25em]">Nama Lengkap</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Contoh: Budi Santoso" 
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-outline-variant/20 focus:border-primary focus:ring-0 text-lg font-medium transition-all placeholder:text-on-surface-variant/30"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.25em]">Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="email@perusahaan.com" 
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-outline-variant/20 focus:border-primary focus:ring-0 text-lg font-medium transition-all placeholder:text-on-surface-variant/30"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-[0.25em]">Pilih Peran</label>
                    <div className="grid grid-cols-1 gap-3">
                      {roles.map((role) => (
                        <button
                          key={role.id}
                          type="button"
                          onClick={() => setSelectedRole(role.id as Role)}
                          className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                            selectedRole === role.id 
                            ? 'border-primary bg-primary/5 text-primary' 
                            : 'border-outline-variant/10 hover:border-primary/30 text-on-surface-variant'
                          }`}
                        >
                          <div className={`p-2 rounded-xl transition-colors ${selectedRole === role.id ? 'bg-primary text-on-primary' : 'bg-surface-container-high'}`}>
                            <role.icon className="w-5 h-5" />
                          </div>
                          <span className="text-sm font-bold uppercase tracking-tight">{role.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div className="p-4 bg-error-container/50 text-on-error-container rounded-xl text-[11px] font-bold uppercase tracking-wider border border-error/10">
                      {error}
                    </div>
                  )}

                  <div className="space-y-4 pt-4">
                    <button
                      type="submit"
                      className="w-full py-5 bg-primary text-on-primary rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:bg-primary/90 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                    >
                      Daftar Sekarang
                      <ArrowRight className="w-6 h-6" />
                    </button>

                    <div className="flex items-center gap-4 py-2">
                      <div className="h-px bg-outline-variant/10 flex-grow"></div>
                      <span className="text-[10px] font-bold text-on-surface-variant/30 uppercase tracking-[0.3em]">Atau</span>
                      <div className="h-px bg-outline-variant/10 flex-grow"></div>
                    </div>

                    <button
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                      type="button"
                      className="w-full py-4 bg-white text-on-surface border-2 border-outline-variant/20 rounded-2xl font-bold text-base shadow-sm hover:bg-surface-container transition-all active:scale-[0.98] flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <Loader2 className="w-6 h-6 animate-spin" />
                      ) : (
                        <>
                          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-6 h-6" />
                          Daftar dengan Google
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      );
    }
