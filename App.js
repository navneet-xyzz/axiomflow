import React from 'react';
import GradientBlinds from './GradientBlinds';
import Navbar from './Navbar';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0 }}>
      <Navbar />
      <GradientBlinds
        gradientColors={['#FF9FFC', '#5227FF']}
        angle={0}
        noise={0.3}
        blindCount={12}
        blindMinWidth={50}
        spotlightRadius={0.5}
        spotlightSoftness={1}
        spotlightOpacity={1}
        mouseDampening={0.15}
        distortAmount={0}
        shineDirection="left"
        mixBlendMode="lighten"
      />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'white', textAlign: 'center', zIndex: 10, maxWidth: '1000px', padding: '0 20px' }}>
        <h1 style={{ 
          fontSize: '5.5rem', 
          fontWeight: '800', 
          marginBottom: '1.5rem', 
          lineHeight: '1.1', 
          textShadow: '0 5px 15px rgba(0, 0, 0, 0.5)', 
          fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif"
        }}>
          <span style={{ display: 'block', color: 'white' }}>Automate Your</span>
          <span style={{ 
            display: 'block', 
            background: 'linear-gradient(90deg, #8a2be2, #ff69b4)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textFillColor: 'transparent'
          }}>Operational Grind</span>
        </h1>
        <p style={{ 
          fontSize: '1.6rem', 
          fontWeight: '300', 
          marginBottom: '3rem', 
          lineHeight: '1.8', 
          textShadow: '0 3px 6px rgba(0, 0, 0, 0.4)', 
          opacity: 0.9, 
          color: '#f0f0f0',
          fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
          maxWidth: '900px',
          margin: '0 auto 3rem auto',
          textAlign: 'center',
          letterSpacing: '0.01em'
        }}>
          <span style={{ display: 'block', marginBottom: '0.5rem' }}>
            We implement focused, no-nonsense AI that tackles your most tedious tasks—
          </span>
          <span style={{ display: 'block' }}>
            delivering clear cost savings and measurable efficiency from day one.
          </span>
        </p>
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          <button style={{ 
            padding: '18px 36px', 
            fontSize: '1.1rem', 
            fontWeight: '600', 
            background: 'linear-gradient(135deg, #ff6b35, #f7931e)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 6px 20px rgba(255, 107, 53, 0.35)',
            textTransform: 'none',
            fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: '0.005em',
            minWidth: '200px'
          }}>
            Start Automating Now
          </button>
          <a href="#" style={{ 
            fontSize: '1.1rem', 
            fontWeight: '500', 
            color: 'white', 
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontFamily: "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif",
            letterSpacing: '0.005em',
            padding: '18px 0'
          }}>
            See It in Action →
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
