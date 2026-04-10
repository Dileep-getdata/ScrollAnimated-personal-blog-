import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Code, Gamepad2, Plane, BookOpen, Brain, BookMarked, Home } from 'lucide-react';

const ProfileOverlay = ({ scrollProgress }) => {
  // Fade out details near the very end to match the "blank page" requirement
  const opacity = scrollProgress > 0.95 ? 0 : 1;

  // Interests map for icons
  const interests = [
    { name: "Traveling", icon: <Plane size={18} /> },
    { name: "Coding", icon: <Code size={18} /> },
    { name: "Gaming", icon: <Gamepad2 size={18} /> },
    { name: "Movies", icon: <Home size={18} /> },
    { name: "Reading", icon: <BookOpen size={18} /> },
    { name: "Documentation", icon: <BookMarked size={18} /> },
    { name: "Gen AI", icon: <Brain size={18} /> },
    { name: "Drones", icon: <Plane size={18} /> },
    { name: "Photography", icon: <Camera size={18} /> },
  ];

  return (
    <motion.div 
      className="profile-overlay glass-panel"
      style={{ 
          opacity,
          position: 'fixed',
          top: '10vh',
          left: '5vw',
          padding: '2rem',
          maxWidth: '400px',
          zIndex: 10,
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: opacity, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div style={{ padding: '0.5rem' }}>
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800 }}
        >
          Dilee Thiriveedhi
        </motion.h1>
        
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ 
            color: 'var(--accent)', 
            marginBottom: '2rem', 
            fontSize: '1.2rem',
            textTransform: 'uppercase',
            letterSpacing: '2px'
          }}
        >
          Full Stack Developer
        </motion.h3>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Interests & Hobbies</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            {interests.map((interest, idx) => (
              <span 
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 1rem',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  fontSize: '0.85rem'
                }}
              >
                {interest.icon}
                {interest.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProfileOverlay;
