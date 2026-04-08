'use client';
import { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';
import animationData from '@/public/boy.json'; // download from lottiefiles

export default function AIAssistant() {
  const ref = useRef(null);
  const [color, setColor] = useState('#7C3AED');

  let mouseX = 0;
  let mouseY = 0;
  let posX = 100;
  let posY = 100;

  useEffect(() => {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animate = () => {
      posX += (mouseX - posX) * 0.08;
      posY += (mouseY - posY) * 0.08;

      if (ref.current) {
        ref.current.style.transform = `translate(${posX}px, ${posY}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 w-24 h-24 z-50 pointer-events-auto"
      onMouseEnter={() => setColor('#06B6D4')}
      onMouseLeave={() => setColor('#7C3AED')}
      onClick={() => alert('Hi! I am your AI assistant 🤖')}
      style={{ filter: `drop-shadow(0 0 15px ${color})` }}
    >
      <Lottie animationData={animationData} loop />
    </div>
  );
}