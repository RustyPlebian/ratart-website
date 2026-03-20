import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import fleshMachine from '../assets/flesh_machine_close.jpg';
import huldaCover from '../assets/hulda.jpg';

// We'll replace these placeholders with generated images in the next steps
const placeholderImg = "https://via.placeholder.com/800x600/111/fff?text=Coming+Soon";

export const artistData: Record<string, any> = {
    "1": {
        name: 'FLESH MACHINE',
        genre: 'Alternative Rock',
        image: fleshMachine,
        origin: 'Reykjavík, IS',
        bio: "Flesh Machine is an alternative rock outfit originally formed in the underground scene of Reykjavík. Known for their high-energy performances and raw emotional expression, they blend classic rock aesthetics with modern, dark synth-pop elements. Their sound is characterized by gritty vocals, driving basslines, and surprisingly melodic hooks. Since joining RatArt Management, Flesh Machine has been headlining local venues and is preparing for their first European tour.",
        images: [
            placeholderImg,
            placeholderImg,
            placeholderImg
        ]
    },
    "5": {
        name: 'HULDA',
        genre: 'Alternative Pop',
        image: huldaCover,
        origin: 'Reykjavík, IS',
        bio: "Hulda is an alternative pop artist whose music is characterized by its ethereal atmosphere and deeply personal lyrics. Weaving intricate vocal melodies over minimalist, bass-heavy production, she creates a sonic landscape that is both intimate and expansive. Her background in classical composition shines through in her complex arrangements, but her pop sensibilities make her tracks endlessly replayable. Hulda is currently working on her debut EP with RatArt.",
        images: [
            placeholderImg,
            placeholderImg,
            placeholderImg
        ]
    }
}

const ArtistPage = () => {
    const { id } = useParams<{ id: string }>();
    const artist = id ? artistData[id] : null;

    if (!artist) {
        return (
            <div className="section-padding container" style={{ textAlign: 'center', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Artist Not Found</h1>
                <Link to="/" style={{ color: 'var(--accent-color)', textDecoration: 'none', fontWeight: 700 }}>Return Home</Link>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ paddingTop: '80px', minHeight: '100vh' }}
        >
            {/* Header Section */}
            <section style={{
                position: 'relative',
                height: '60vh',
                display: 'flex',
                alignItems: 'flex-end',
                paddingBottom: '4rem'
            }}>
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundImage: `url(${artist.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(50%) contrast(120%)',
                    zIndex: -2
                }} />
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to top, var(--bg-color) 0%, rgba(10,10,10,0.5) 50%, rgba(10,10,10,0.8) 100%)',
                    zIndex: -1
                }} />

                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
                        <h1 style={{ fontSize: '5rem', marginBottom: '0.5rem', lineHeight: 1 }}>
                            {artist.name.split(' ').map((word: string, i: number) =>
                                i === 1 ? <span key={i} className="accent-text"> {word}</span> : <span key={i}>{word}</span>
                            )}
                        </h1>
                        <p style={{ fontSize: '1.5rem', color: 'var(--muted-text)', fontWeight: 700, letterSpacing: '0.2em' }}>
                            {artist.genre.toUpperCase()} &bull; {artist.origin.toUpperCase()}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Biography Section */}
            <section className="section-padding container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>BIOGRAPHY</h2>
                        <div style={{ width: '50px', height: '5px', background: 'var(--accent-color)', marginBottom: '2rem' }} />
                    </div>
                    <div>
                        <p style={{ fontSize: '1.25rem', lineHeight: 1.8, color: 'var(--muted-text)' }}>
                            {artist.bio}
                        </p>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="section-padding container">
                <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>
                    GALLERY
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    {artist.images.map((img: string, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            style={{ aspectRatio: '1', overflow: 'hidden', position: 'relative' }}
                        >
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                src={img}
                                alt={`${artist.name} Gallery Image ${index + 1}`}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>
                    ))}
                </div>
            </section>
        </motion.div>
    );
};

export default ArtistPage;
