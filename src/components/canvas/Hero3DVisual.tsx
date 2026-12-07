import React, { useEffect, useRef } from 'react';

export const Hero3DVisual: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = container.clientWidth || 400);
    let height = (canvas.height = container.clientHeight || 400);

    const handleResize = () => {
      if (!canvas || !container) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // State variables for auto spin vs mouse interactive control
    let isHovered = false;
    let autoSpinFactor = 1.0; // 1 = full auto spin, 0 = controlled strictly by mouse

    let autoAngleX = 0;
    let autoAngleY = 0;

    let targetMouseAngleX = 0;
    let targetMouseAngleY = 0;
    let currMouseAngleX = 0;
    let currMouseAngleY = 0;

    let targetShiftX = 0;
    let targetShiftY = 0;
    let currShiftX = 0;
    let currShiftY = 0;

    const handleMouseEnter = () => {
      isHovered = true;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      isHovered = true;

      // Normalized coordinates relative to center (-1 to +1)
      const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const clampedX = Math.max(-1.5, Math.min(1.5, normX));
      const clampedY = Math.max(-1.5, Math.min(1.5, normY));

      // Direct interactive angles: mouse right -> turns right, mouse top -> tilts up
      targetMouseAngleY = clampedX * 1.8;
      targetMouseAngleX = -clampedY * 1.8;

      // Center parallax shift following mouse direction
      targetShiftX = clampedX * 35;
      targetShiftY = clampedY * 35;
    };

    const handleMouseLeave = () => {
      isHovered = false;
      targetMouseAngleX = 0;
      targetMouseAngleY = 0;
      targetShiftX = 0;
      targetShiftY = 0;
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Also listen to window mousemove so proximity near hero canvas registers
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const isNear =
        e.clientX >= rect.left - 40 &&
        e.clientX <= rect.right + 40 &&
        e.clientY >= rect.top - 40 &&
        e.clientY <= rect.bottom + 40;

      if (!isNear && isHovered) {
        handleMouseLeave();
      }
    };
    window.addEventListener('mousemove', handleWindowMouseMove);

    // Generate 3D Sphere Wireframe Nodes
    const points: { x: number; y: number; z: number }[] = [];
    const numLat = 18;
    const numLong = 24;
    const radius = Math.min(width, height) * 0.33;

    for (let i = 0; i <= numLat; i++) {
      const theta = (i * Math.PI) / numLat;
      const sinTheta = Math.sin(theta);
      const cosTheta = Math.cos(theta);

      for (let j = 0; j <= numLong; j++) {
        const phi = (j * 2 * Math.PI) / numLong;
        const sinPhi = Math.sin(phi);
        const cosPhi = Math.cos(phi);

        points.push({
          x: radius * sinTheta * cosPhi,
          y: radius * cosTheta,
          z: radius * sinTheta * sinPhi,
        });
      }
    }

    const render = () => {
      // Smoothly blend auto spin factor: 1 when idle, 0 when mouse is above canvas
      const targetSpinFactor = isHovered ? 0.0 : 1.0;
      autoSpinFactor += (targetSpinFactor - autoSpinFactor) * 0.08;

      // Auto spin increments only when not hovered
      autoAngleY += 0.005 * autoSpinFactor;
      autoAngleX += 0.002 * autoSpinFactor;

      // Lerp mouse interactive angles & shifts
      currMouseAngleX += (targetMouseAngleX - currMouseAngleX) * 0.08;
      currMouseAngleY += (targetMouseAngleY - currMouseAngleY) * 0.08;
      currShiftX += (targetShiftX - currShiftX) * 0.08;
      currShiftY += (targetShiftY - currShiftY) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Center location with dynamic parallax shift
      const centerX = width / 2 + currShiftX;
      const centerY = height / 2 + currShiftY;

      // Total combined angles
      const angleX = autoAngleX + currMouseAngleX;
      const angleY = autoAngleY + currMouseAngleY;

      // Dynamic glowing backdrop
      const glowGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        10,
        centerX,
        centerY,
        radius * 1.5
      );
      glowGradient.addColorStop(0, isHovered ? 'rgba(0, 240, 255, 0.3)' : 'rgba(0, 240, 255, 0.18)');
      glowGradient.addColorStop(0.5, 'rgba(112, 0, 255, 0.1)');
      glowGradient.addColorStop(1, 'rgba(8, 8, 8, 0)');

      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // Rotation matrix values
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projectedPoints: { x: number; y: number; scale: number; z: number }[] = [];

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        // Rotate Y
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        // Rotate X
        let y1 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        // Perspective projection
        const perspective = 600;
        const scale = perspective / (perspective + z2);

        projectedPoints.push({
          x: centerX + x1 * scale,
          y: centerY + y1 * scale,
          scale,
          z: z2,
        });
      }

      // Draw 3D wireframe lines
      ctx.lineWidth = isHovered ? 0.95 : 0.8;

      for (let i = 0; i < points.length; i++) {
        const p1 = projectedPoints[i];
        if (p1.z > 60) continue;

        const next = projectedPoints[(i + 1) % points.length];
        const alpha = Math.max(0.05, (isHovered ? 0.65 : 0.5) - p1.z / (radius * 2.2));

        ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
      }

      // Draw glowing 3D nodes
      for (let i = 0; i < projectedPoints.length; i += 2) {
        const p = projectedPoints[i];
        if (p.z > 90) continue;

        const nodeRadius = Math.max(0.8, (isHovered ? 2.6 : 2.2) * p.scale);
        const nodeAlpha = Math.max(0.1, 0.85 - p.z / (radius * 2.2));

        ctx.fillStyle = i % 4 === 0 ? `rgba(0, 240, 255, ${nodeAlpha})` : `rgba(255, 255, 255, ${nodeAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer accent orbital rings
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angleY * 0.7);

      ctx.strokeStyle = isHovered ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.25, radius * 0.45, Math.PI / 4, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = isHovered ? 'rgba(0, 240, 255, 0.5)' : 'rgba(0, 240, 255, 0.3)';
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.12, radius * 0.35, -Math.PI / 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleWindowMouseMove);
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-cursor="hover"
      className="relative w-full h-[380px] md:h-[480px] flex items-center justify-center pointer-events-auto cursor-pointer"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};
