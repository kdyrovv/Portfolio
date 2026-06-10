import React, { useRef, useState, useEffect } from "react";
import { MagnetProps } from "../types";

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
}: MagnetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0 });
  const [isInside, setIsInside] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();

      // Find center coordinate of element
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      // Checks if cursor is within specified padding distance of the element edge
      const isNear =
        mouseX >= rect.left - padding &&
        mouseX <= rect.right + padding &&
        mouseY >= rect.top - padding &&
        mouseY <= rect.bottom + padding;

      if (isNear) {
        setIsInside(true);
        // Track displacement from center and reduce by strength factor
        const moveX = (mouseX - centerX) / strength;
        const moveY = (mouseY - centerY) / strength;
        setTransform({ x: moveX, y: moveY });
      } else {
        setIsInside(false);
        setTransform({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [padding, strength]);

  const style: React.CSSProperties = {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    transition: isInside ? activeTransition : inactiveTransition,
    willChange: "transform",
  };

  return (
    <div ref={containerRef} className="relative inline-block w-full h-full flex items-center justify-center">
      <div style={style} className="w-full h-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
