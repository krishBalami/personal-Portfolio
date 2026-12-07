import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  dataCursor?: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  onClick,
  dataCursor = 'hover',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, spotlightX: 50, spotlightY: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    // Mouse coordinates relative to card center (-1 to 1)
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Rotation calculation (-6deg to 6deg)
    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 12;

    // Spotlight coordinates (percentage)
    const spotlightX = x * 100;
    const spotlightY = y * 100;

    setTransform({
      rotateX,
      rotateY,
      spotlightX,
      spotlightY,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setTransform((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      opacity: 0,
    }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={dataCursor}
      style={{
        perspective: 1000,
      }}
      className={`relative rounded-2xl cursor-pointer group transition-all duration-300 ${className}`}
    >
      <motion.div
        animate={{
          rotateX: transform.rotateX,
          rotateY: transform.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.5 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full rounded-2xl relative overflow-hidden bg-bg-card border border-white/10 group-hover:border-white/25 transition-colors duration-300"
      >
        {/* Dynamic Cursor Spotlight Light */}
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30"
          style={{
            background: `radial-gradient(600px circle at ${transform.spotlightX}% ${transform.spotlightY}%, rgba(0, 240, 255, 0.12), transparent 40%)`,
          }}
        />

        {/* Ambient fine border glow */}
        <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-[#00F0FF]/30 transition-colors duration-300 z-20 pointer-events-none" />

        {/* Card Content */}
        <div style={{ transform: 'translateZ(10px)' }}>{children}</div>
      </motion.div>
    </motion.div>
  );
};
