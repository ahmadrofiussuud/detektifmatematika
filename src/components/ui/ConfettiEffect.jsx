export function triggerConfetti(count = 40) {
  if (typeof window === 'undefined') return;

  const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF922B'];
  const body = document.body;
  if (!body) return;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    
    // Styling particle container
    el.style.position = 'fixed';
    el.style.top = '-20px';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.zIndex = '9999';
    el.style.pointerEvents = 'none';
    
    // Choose size
    const size = Math.random() * 12 + 8; // 8px to 20px
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    
    // Random color
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Particle SVG (Circle or Star shape)
    const isCircle = Math.random() > 0.4;
    let svgHtml = '';
    if (isCircle) {
      svgHtml = `<svg viewBox="0 0 10 10" width="100%" height="100%"><circle cx="5" cy="5" r="4.5" fill="${color}" /></svg>`;
    } else {
      svgHtml = `<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192L12 .587z" fill="${color}" /></svg>`;
    }
    
    el.innerHTML = svgHtml;
    
    // Animation properties
    const duration = Math.random() * 0.8 + 1.2; // 1.2s to 2.0s
    const delay = Math.random() * 0.3; // 0s to 0.3s
    el.style.animation = `confetti-fall ${duration}s linear ${delay}s forwards`;
    
    body.appendChild(el);
    
    // Self destroy after animation finishes
    setTimeout(() => {
      el.remove();
    }, (duration + delay + 0.1) * 1000);
  }
}

// React component wrapper as an option if needed
import React, { useEffect } from 'react';

export const ConfettiEffect = ({ active = false, count = 40 }) => {
  useEffect(() => {
    if (active) {
      triggerConfetti(count);
    }
  }, [active, count]);

  return null;
};

export default ConfettiEffect;
