import React from 'react';

export default function MangaToggle({ isManga, setIsManga }) {
  return (
    <button
      onClick={() => setIsManga(!isManga)}
      title="Toggle Manga Mode"
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        backgroundColor: isManga ? 'var(--color-bg)' : 'var(--color-text-secondary)',
        border: `2px solid ${isManga ? 'var(--color-text-primary)' : 'transparent'}`,
        cursor: 'pointer',
        zIndex: 1000,
        opacity: 0.5,
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
      onMouseLeave={(e) => e.currentTarget.style.opacity = '0.5'}
    />
  );
}
