import { useEffect, useRef, useState } from 'react';
import Lottie from 'lottie-react';
import animationData from '@/assets/boy.json'; // Place the downloaded boy.json in src/assets/

export default function AIAssistant() {
  const ref = useRef(null);
  const [color, setColor] = useState('#7C3AED');

  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const posX = useRef(100);
  const posY = useRef(100);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.current = e.clientX;
      mouseY.current = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      posX.current += (mouseX.current - posX.current) * 0.08;
      posY.current += (mouseY.current - posY.current) * 0.08;

      if (ref.current) {
        ref.current.style.transform = `translate(${posX.current}px, ${posY.current}px)`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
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