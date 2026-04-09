'use client';
import { useEffect } from 'react';

export default function ClickParticles() {
  useEffect(() => {
    const handleClick = (e) => {
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement("span");
        particle.classList.add("particle");

        document.body.appendChild(particle);

        const x = e.clientX;
        const y = e.clientY;

        particle.style.left = x + "px";
        particle.style.top = y + "px";

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 80;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        particle.animate([
          { transform: `translate(0,0)`, opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 }
        ], {
          duration: 600,
          easing: "ease-out"
        });

        setTimeout(() => particle.remove(), 600);
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}