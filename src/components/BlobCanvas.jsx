'use client';
import { useEffect, useRef } from 'react';

export default function BlobCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let blobs = [];

    const handleMouseMove = (e) => {
      blobs.push({
        x: e.clientX,
        y: e.clientY,
        size: 20,
        alpha: 1
      });
    };

    const animateBlob = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      blobs.forEach((b, i) => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,102,241,${b.alpha})`;
        ctx.fill();

        b.size += 0.5;
        b.alpha -= 0.02;

        if (b.alpha <= 0) blobs.splice(i, 1);
      });

      requestAnimationFrame(animateBlob);
    };

    document.addEventListener("mousemove", handleMouseMove);
    animateBlob();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="blobCanvas" />;
}