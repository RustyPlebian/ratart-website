import { motion } from 'framer-motion';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 100,
            background: 'rgba(10, 10, 10, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                height: '80px'
            }}>
                <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                    >
                        <img src={logo} alt="RatArt Logo" style={{ height: '40px', width: 'auto' }} />
                        <div style={{ fontSize: '1.5rem', fontWeight: 900 }}>
                            RAT<span className="accent-text">ART</span>
                        </div>
                    </motion.div>
                </Link>

                {/* Desktop Menu */}
                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-menu">
                    <a href="/#artists" style={{ fontWeight: 700 }}>ARTISTS</a>
                    <a href="/#shows" style={{ fontWeight: 700 }}>SHOWS</a>
                    <a href="/#merch" style={{ fontWeight: 700 }}>MERCH</a>
                    <a href="/#about" style={{ fontWeight: 700 }}>ABOUT</a>
                    <a href="/#contact" style={{ fontWeight: 700 }}>CONTACT</a>
                    <div style={{ display: 'flex', gap: '1rem', marginLeft: '1rem' }}>
                        <Search size={20} className="accent-text" />
                        <ShoppingBag size={20} />
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div style={{ display: 'none' }} className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
