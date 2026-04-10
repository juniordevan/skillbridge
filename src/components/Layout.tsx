import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Rocket, PlayCircle, LogIn, LogOut, User } from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Logo } from './Logo';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      // Handle cancellation errors gracefully
      if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
        console.log('Sign-in cancelled by user');
      } else {
        console.error('Error signing in:', error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };
  
  const navLinks = [
    { name: 'Simulations', path: '/' },
    { name: 'Insights', path: '/insights' },
    { name: 'Learning', path: '/learning' },
    { name: 'Showcase', path: '/showcase' },
    { name: 'Jobs', path: '/jobs' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav border-b border-outline-variant/10">
      <div className="flex justify-between items-center h-16 px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center">
            <Logo className="h-16 md:h-24" />
          </Link>
          <div className="hidden md:flex gap-8 font-headline font-semibold tracking-tight text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors hover:text-primary ${
                  location.pathname === link.path ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 font-headline font-semibold text-sm">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 bg-surface-container rounded-lg">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <User className="w-4 h-4" />
                )}
                <span className="text-xs max-w-[100px] truncate">{user.displayName}</span>
              </div>
              <button 
                onClick={handleSignOut}
                className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all active:scale-95"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => navigate('/login')}
                disabled={isLoading}
                className="px-5 py-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <LogIn className="w-4 h-4" /> {isLoading ? 'Signing In...' : 'Sign In'}
              </button>
              <button 
                onClick={() => navigate('/register')}
                disabled={isLoading}
                className="px-5 py-2 bg-primary text-on-primary rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Join Now
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto text-xs leading-relaxed tracking-wide">
        <div className="space-y-4">
          <Logo className="h-20" />
          <p className="text-on-surface-variant">
            Platform kurasi akademik paling inovatif untuk mempersiapkan talenta masa depan.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-primary mb-4 uppercase tracking-widest">Company</h4>
          <ul className="space-y-2">
            <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">About Us</a></li>
            <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Research Foundation</a></li>
            <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Help Center</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-primary mb-4 uppercase tracking-widest">Legal</h4>
          <ul className="space-y-2">
            <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-primary mb-4 uppercase tracking-widest">Newsletter</h4>
          <div className="flex gap-2">
            <input
              className="bg-surface-container-lowest border-none rounded-lg text-xs px-4 py-2 w-full focus:ring-2 focus:ring-primary"
              placeholder="Email kamu"
              type="email"
            />
            <button className="bg-primary text-on-primary px-4 py-2 rounded-lg">
              <PlayCircle className="w-4 h-4 rotate-90 fill-current" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-12 pt-8 border-t border-outline-variant/10 text-center text-on-surface-variant">
        © 2024 SkillBridge Academic Curator. All rights reserved.
      </div>
    </footer>
  );
}
