'use client';
import { useEffect } from 'react';

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.createElement('div');
    glow.style.position = 'fixed';
    glow.style.width = '300px';
    glow.style.height = '300px';
    glow.style.borderRadius = '50%';
    glow.style.pointerEvents = 'none';
    glow.style.background = 'radial-gradient(circle, rgba(124,58,237,0.4), transparent 70%)';
    glow.style.zIndex = '9998';
    glow.style.transform = 'translate(-50%, -50%)';
    glow.style.transition = 'opacity 0.3s ease';
    glow.style.opacity = '0';
    document.body.appendChild(glow);

    const move = (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      glow.style.opacity = '1';
    };

    const mouseLeave = () => {
      glow.style.opacity = '0';
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', mouseLeave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', mouseLeave);
      document.body.removeChild(glow);
    };
  }, []);

  return null;
}
