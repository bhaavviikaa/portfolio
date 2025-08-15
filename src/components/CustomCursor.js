import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  useEffect(() => {
    const onMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      // Hover detection (safe)
      const el = document.elementFromPoint(e.clientX, e.clientY);
      const isInteractive = !!el && typeof el.closest === 'function' && (
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.closest('a, button, .btn-primary, .card, .nav-link, input, textarea, select')
      );
      setIsHovering(!!isInteractive);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // rAF smoothing loop (lerp)
    const smooth = () => {
      const ease = 0.18; // lower = smoother (slower)
      const { x: tx, y: ty } = targetRef.current;
      const { x: cx, y: cy } = currentRef.current;
      const nx = cx + (tx - cx) * ease;
      const ny = cy + (ty - cy) * ease;
      currentRef.current = { x: nx, y: ny };
      setPosition({ x: nx, y: ny });
      rafRef.current = requestAnimationFrame(smooth);
    };
    rafRef.current = requestAnimationFrame(smooth);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Main cursor dot (positioned via translate3d for GPU acceleration) */}
      <div
        className="fixed pointer-events-none z-[9999] will-change-transform"
        style={{
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0)`,
        }}
      >
        <div
          className={`w-2 h-2 rounded-full shadow-lg transition-transform duration-150 ${
            isHovering ? 'scale-150 bg-blue-500' : 'scale-100 bg-cyan-400'
          } ${isClicking ? 'scale-95' : ''}`}
        />
      </div>

      {/* Outer ring */}
      <div
        className="fixed pointer-events-none z-[9998] will-change-transform"
        style={{
          transform: `translate3d(${position.x - 20}px, ${position.y - 20}px, 0)`,
        }}
      >
        <div
          className={`w-10 h-10 rounded-full transition-[border,transform] duration-200 ${
            isHovering ? 'border-2 border-blue-500/50 scale-110' : 'border-2 border-cyan-400/30 scale-100'
          } ${isClicking ? 'scale-95' : ''}`}
        />
      </div>

      {/* Glow effect */}
      <div
        className="fixed pointer-events-none z-[9997] will-change-transform"
        style={{
          transform: `translate3d(${position.x - 30}px, ${position.y - 30}px, 0)`,
        }}
      >
        <div
          className={`w-16 h-16 rounded-full blur-xl transition-[opacity,transform] duration-300 ${
            isHovering ? 'opacity-100 scale-110 bg-gradient-to-r from-cyan-400/20 to-blue-500/20' : 'opacity-60 scale-100 bg-gradient-to-r from-cyan-400/15 to-blue-500/15'
          }`}
        />
      </div>

      {/* Click ripple effect */}
      {isClicking && (
        <div
          className="fixed pointer-events-none z-[9996] will-change-transform"
          style={{
            transform: `translate3d(${position.x - 25}px, ${position.y - 25}px, 0)`,
          }}
        >
          <div className="w-12 h-12 border-2 border-cyan-400 rounded-full animate-ping" />
        </div>
      )}
    </>
  );
};

export default CustomCursor; 