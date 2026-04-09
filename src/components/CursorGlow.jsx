'use client';
import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const cursorRef = useRef(null);
  const animationRef = useRef(null);
  const mousePos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const cursorPos = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const animateCursor = () => {
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.1;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.1;
      cursor.style.left = `${cursorPos.current.x}px`;
      cursor.style.top = `${cursorPos.current.y}px`;
      animationRef.current = requestAnimationFrame(animateCursor);
    };

    document.body.style.cursor = 'none';
    window.addEventListener('mousemove', handleMouseMove);
    animationRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationRef.current);
      document.body.style.cursor = '';
    };
  }, []);

  return <div ref={cursorRef} className="cursor" />;
}
