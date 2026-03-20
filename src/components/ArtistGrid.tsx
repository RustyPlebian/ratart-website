import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import fleshMachine from '../assets/flesh_machine_close.jpg';
import huldaCover from '../assets/hulda.jpg';

const artists = [
    { id: 1, name: 'FLESH MACHINE', genre: 'Alternative Rock', image: fleshMachine, origin: 'Reykjavík, IS' },
    { id: 5, name: 'HULDA', genre: 'Alternative Pop', image: huldaCover, origin: 'Reykjavík, IS' },
];

const ArtistGrid = () => {
    return (
        <section id="artists" className="section-padding">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem' }}>The <span className="accent-text">Roster</span></h2>
                    <p style={{ color: 'var(--muted-text)', maxWidth: '300px' }}>
                        A curated selection of artists pushing the limits of modern sound.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {artists.map((artist, index) => (
                        <Link to={`/artist/${artist.id}`} key={artist.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
                            >
                                <div style={{ aspectRatio: '3/4', position: 'relative' }}>
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        src={artist.image}
                                        alt={artist.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        left: 0,
                                        width: '100%',
                                        padding: '1.5rem',
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                                    }}>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{artist.name}</h3>
                                        <p style={{ color: 'var(--accent-color)', fontSize: '0.8rem', fontWeight: 700 }}>{artist.genre}</p>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ArtistGrid;
