import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleIdRef = useRef(0);

  // Motion values for smooth cursor tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Spring settings for the lagging outer circle
  const springConfig = { damping: 25, stiffness: 180, mass: 0.6 };
  const cursorSpringX = useSpring(cursorX, springConfig);
  const cursorSpringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Hide cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsClicked(true);
      
      // Spawn ripple
      const newRipple = {
        id: rippleIdRef.current++,
        x: e.clientX,
        y: e.clientY
      };
      setRipples((prev) => [...prev, newRipple]);
    };

    const handleMouseUp = () => {
      setIsClicked(false);
    };

    // Clean up ripples when they finish animating
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target or parent is interactive
      const isInteractive = 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('.interactive-card') ||
        target.classList.contains('interactive-item');

      if (isInteractive) {
        setIsHovered(true);
        
        // Custom text inside cursor for special cards
        const card = target.closest('[data-cursor-text]');
        if (card) {
          setHoverText(card.getAttribute('data-cursor-text') || '');
        } else {
          setHoverText('');
        }
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    // Magnetic effects
    const setupMagneticElements = () => {
      const magneticElements = document.querySelectorAll('.magnetic-btn');
      
      magneticElements.forEach((elem) => {
        const htmlElem = elem as HTMLElement;
        const handleMagneticMove = (e: MouseEvent) => {
          const rect = htmlElem.getBoundingClientRect();
          const elemCenterX = rect.left + rect.width / 2;
          const elemCenterY = rect.top + rect.height / 2;
          
          // Calculate distance from mouse to center
          const dx = e.clientX - elemCenterX;
          const dy = e.clientY - elemCenterY;
          
          // Pull element slightly
          const strength = 0.35; // strength multiplier
          htmlElem.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
        };

        const handleMagneticLeave = () => {
          htmlElem.style.transform = 'translate(0px, 0px)';
        };

        htmlElem.addEventListener('mousemove', handleMagneticMove);
        htmlElem.addEventListener('mouseleave', handleMagneticLeave);
      });
    };

    // Delay setup slightly to ensure DOM is fully rendered
    const magneticTimeout = setTimeout(setupMagneticElements, 1000);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      clearTimeout(magneticTimeout);
    };
  }, [cursorX, cursorY]);

  // Clean up ripples older than 600ms
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  if (!isVisible) return null;

  return (
    <>
      {/* Click ripples */}
      {ripples.map((r) => (
        <motion.div
          key={r.id}
          initial={{ opacity: 0.8, scale: 0 }}
          animate={{ opacity: 0, scale: 4.5 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="fixed pointer-events-none rounded-full border border-[#00E5FF] z-40 bg-transparent"
          style={{
            left: r.x - 20,
            top: r.y - 20,
            width: 40,
            height: 40,
            boxShadow: '0 0 12px rgba(0, 229, 255, 0.45)',
          }}
        />
      ))}

      {/* Inner precise dot */}
      <motion.div
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-white z-50 pointer-events-none mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isClicked ? 0.7 : isHovered ? 1.4 : 1,
          backgroundColor: isHovered ? '#00E5FF' : '#ffffff',
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Outer spring-based glow trail */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border pointer-events-none z-50 flex items-center justify-center overflow-hidden"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isHovered ? 64 : 32,
          height: isHovered ? 64 : 32,
          borderColor: isHovered ? 'rgba(0, 229, 255, 0.6)' : 'rgba(139, 92, 246, 0.35)',
          boxShadow: isHovered 
            ? '0 0 15px rgba(0, 229, 255, 0.25), inset 0 0 10px rgba(0, 229, 255, 0.1)' 
            : '0 0 8px rgba(139, 92, 246, 0.1)',
          backdropFilter: isHovered ? 'blur(1px)' : 'none',
        }}
        animate={{
          scale: isClicked ? 0.9 : 1,
        }}
        transition={{ duration: 0.1 }}
      >
        {/* Dynamic Hover Text (like "VIEW") */}
        {hoverText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono tracking-widest font-black text-[#00E5FF]"
          >
            {hoverText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
