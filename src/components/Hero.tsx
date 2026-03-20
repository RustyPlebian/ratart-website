import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

const Hero = () => {
    return (
        <section className="section-padding" style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            paddingTop: '120px',
            textAlign: 'center'
        }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    style={{ marginBottom: '3rem' }}
                >
                    <img
                        src={logo}
                        alt="RatArt Logo"
                        style={{
                            width: 'clamp(200px, 40vw, 500px)',
                            height: 'auto',
                            filter: 'drop-shadow(0 0 20px rgba(33, 80, 168, 0.3))'
                        }}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <h1 style={{ fontSize: 'clamp(3rem, 10vw, 8rem)', marginBottom: '1.5rem' }}>
                        <span className="glitch" data-text="WORK IN PROGRESS">WORK IN PROGRESS</span><br />
                        THE <span className="accent-text">SOUND.</span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        style={{
                            fontSize: '1.25rem',
                            maxWidth: '600px',
                            margin: '0 auto 2.5rem',
                            color: 'var(--muted-text)'
                        }}
                    >
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                    >
                        <motion.button
                            whileHover={{ scale: 1.05, backgroundColor: '#1a4087' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '1.25rem 3rem',
                                background: 'var(--accent-color)',
                                border: 'none',
                                color: 'white',
                                fontSize: '1rem',
                                fontWeight: 900,
                                cursor: 'pointer',
                                borderRadius: '2px',
                                textTransform: 'uppercase',
                                transition: 'background 0.3s'
                            }}
                        >
                            Explore Roster
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
