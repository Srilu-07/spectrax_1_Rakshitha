import React, { useState, useEffect } from 'react';

// Criteria: Enhanced Neon Glow for this component only
const BackToTopButton: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const toggleVisibility = (): void => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = (): void => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      style={styles.fab}
      aria-label="Back to top"
      title="Back to top"
      onMouseEnter={(e) => {
        // Boost glow further on hover
        e.currentTarget.style.transform = 'scale(1.1) translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 48px 0 rgba(0, 0, 0, 0.6), 0 0 45px 15px rgba(0, 255, 255, 0.95)';
        e.currentTarget.style.border = '1px solid rgba(0, 255, 255, 0.9)';
      }}
      onMouseLeave={(e) => {
        // Return to standard (now brighter) glow
        e.currentTarget.style.transform = 'scale(1) translateY(0)';
        e.currentTarget.style.boxShadow = styles.fab.boxShadow as string;
        e.currentTarget.style.border = styles.fab.border as string;
      }}
    >
      ↑
    </button>
  );
};

// Strongly typed React CSS styles
const styles: { fab: React.CSSProperties } = {
  fab: {
    position: 'fixed',
    bottom: '2.5rem',
    right: '2.5rem',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: '#00ffff', // Neon Cyan
    fontWeight: 'bold',
    zIndex: 1000,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
    
    // Glassmorphism properties
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(0, 255, 255, 0.5)', // Brighter neon border tint
    
    // MUCH Brighter Neon Glow Shadow
    // Key changes: wider spread (25px) and higher alpha (0.75) for standard state
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3), 0 0 25px 5px rgba(0, 255, 255, 0.75)',
  },
};

export default BackToTopButton;