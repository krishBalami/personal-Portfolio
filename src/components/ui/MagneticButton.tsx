import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  dataCursor?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = '',
  href,
  variant = 'primary',
  dataCursor = 'hover',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    // Attract button by 30% of distance
    setPosition({ x: middleX * 0.35, y: middleY * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-white text-black font-semibold hover:bg-[#00F0FF] hover:text-black shadow-[0_0_25px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]';
      case 'secondary':
        return 'bg-white/10 text-white hover:bg-white/20 border border-white/15 backdrop-blur-md';
      case 'outline':
        return 'border border-white/20 text-white hover:border-[#00F0FF] hover:text-[#00F0FF] hover:bg-[#00F0FF]/10';
      case 'glass':
        return 'bg-bg-surface/80 border border-white/10 text-white hover:border-white/30 backdrop-blur-lg';
      default:
        return 'bg-white text-black';
    }
  };

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.1 }}
      className={`inline-block relative ${className}`}
    >
      <button
        onClick={onClick}
        data-cursor={dataCursor}
        className={`px-7 py-3.5 rounded-full transition-all duration-300 flex items-center justify-center gap-2 group text-sm md:text-base tracking-wide ${getVariantStyles()}`}
      >
        {children}
      </button>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return content;
};
