'use client';
import { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';
import animationData from '../assets/boy.json';

export default function AIAssistant() {
  const ref = useRef(null);
  const [color, setColor] = useState('#7C3AED');

  let mouseX = 0;
  let mouseY = 0;
  let posX = 100;
  let posY = 100;

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      posX += (mouseX - posX) * 0.08;
      posY += (mouseY - posY) * 0.08;

      if (ref.current) {
        ref.current.style.transform = `translate(${posX}px, ${posY}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
  };

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 w-20 h-20 z-50 cursor-pointer"
      onMouseEnter={() => setColor('#06B6D4')}
      onMouseLeave={() => setColor('#7C3AED')}
      onClick={() => speak("Hi! I am your AI assistant")}
      style={{
        filter: `drop-shadow(0 0 20px ${color})`,
      }}
    >
      <Lottie animationData={animationData} loop />
    </div>
  );
}