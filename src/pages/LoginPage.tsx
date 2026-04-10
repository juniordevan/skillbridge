import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LogIn, Loader2, ArrowLeft, Rocket } from 'lucide-react';
import { auth, db } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setError(null);
    
    try {
      const provider = new GoogleAuthProvider();
      // Force account selection to avoid auto-login issues in some browsers
      provider.setCustomParameters({ prompt: 'select_account' });
      
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user exists in Firestore
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        await updateDoc(userDocRef, {
          lastLogin: serverTimestamp()
        });
        navigate('/');
      } else {
        // If user doesn't exist, redirect to register to choose a role
        // or we can just let them in and ask for role later.
        // For now, let's redirect to register if they haven't picked a role.
        setError('Akun tidak ditemukan. Silakan daftar terlebih dahulu.');
        // Optional: navigate('/register');
      }

    } catch (err: any) {
      console.error('Login error:', err);
      if (err.code === 'auth/cancelled-popup-request') {
        setError('Proses masuk dibatalkan. Silakan klik tombol lagi.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Popup diblokir. Silakan izinkan popup di browser Anda.');
      } else if (err.code === 'auth/popup-closed-by-user') {
        setError('Jendela login ditutup. Silakan coba lagi.');
      } else {
        setError('Gagal masuk. Silakan coba lagi.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Left Side - Visual */}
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
            Selamat Datang <br />Kembali.
          </h2>
          <p className="text-on-primary/70 text-xl max-w-md leading-relaxed">
            Lanjutkan perjalanan kariermu dan akses simulasi kerja terbaru kami.
          </p>
        </div>

        <div className="relative z-10 text-on-primary/50 text-sm font-medium">
          © 2024 SkillBridge Academic Curator
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-grow flex items-center justify-center p-8 lg:p-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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
              <h1 className="text-4xl font-black text-primary tracking-tight">Masuk ke Akun</h1>
              <p className="text-on-surface-variant text-lg">Gunakan akun Google Anda untuk masuk.</p>
            </div>

            <div className="space-y-6 pt-8">
              {error && (
                <div className="p-4 bg-error-container/50 text-on-error-container rounded-xl text-[11px] font-bold uppercase tracking-wider border border-error/10">
                  {error}
                </div>
              )}

              <button
                onClick={handleGoogleSignIn}
                disabled={isLoading}
                className="w-full py-5 bg-white text-on-surface border-2 border-outline-variant/20 rounded-2xl font-black text-xl shadow-sm hover:bg-surface-container transition-all active:scale-[0.98] flex items-center justify-center gap-4 disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-8 h-8" />
                    Masuk dengan Google
                  </>
                )}
              </button>

              <div className="text-center">
                <p className="text-on-surface-variant text-sm">
                  Belum punya akun?{' '}
                  <Link to="/register" className="text-primary font-bold hover:underline">
                    Daftar Sekarang
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
