import React from 'react';
import { motion } from 'framer-motion';

const images = [
  "178895EE-50FD-4F91-AE10-75F549BB7CBE_1_105_c.jpeg",
  "7A430B5D-33CD-4463-B8A3-5F1EE1AB8B33_1_105_c.jpeg",
  "993CD7F0-36EF-4F9E-AB3B-5D99AF1ECC76_1_105_c.jpeg",
  "BE276FDF-1D77-4A10-A12A-2244B4C1E5C0_1_105_c.jpeg"
];

const PersonalGallery = ({ scrollProgress }) => {
  // Only show the gallery between scroll 0.4 and 0.8 to create an emergent feel
  // or just show it consistently on the right side.
  // Actually, let's have it fade in later in the scroll.
  const opacity = scrollProgress > 0.3 && scrollProgress < 0.95 ? 1 : 0;
  const yOffset = scrollProgress > 0.3 ? 0 : 50;

  return (
    <motion.div 
      style={{ opacity, y: yOffset, position: 'fixed', right: '5vw', top: '20vh', zIndex: 9 }}
      transition={{ duration: 0.8 }}
    >
      <div 
        className="glass-panel"
        style={{
          width: '320px',
          padding: '1.5rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          zIndex: 9
        }}
      >
        <h3 style={{ gridColumn: '1 / -1', marginBottom: '0.5rem', fontSize: '1.2rem', textAlign: 'center' }}>
          Captured Moments
        </h3>
        
        {images.map((img, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 2 : -2 }}
            style={{
              width: '100%',
              aspectRatio: '1',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
            }}
          >
            <img 
              src={`/Personal images/${img}`} 
              alt="Personal" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default PersonalGallery;
