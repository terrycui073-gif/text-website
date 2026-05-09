"use client";

import { useEffect, useState } from "react";

type RealProductSpinProps = {
  image: string;
  alt: string;
  compact?: boolean;
};

export default function RealProductSpin({ image, alt, compact = false }: RealProductSpinProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      setPointer({
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const rotateY = (scrollProgress - 0.5) * 54 + pointer.x * 10;
  const rotateX = -pointer.y * 6;
  const translateX = pointer.x * (compact ? 12 : 18);
  const translateY = pointer.y * (compact ? 8 : 12);

  return (
    <div className={compact ? "real-spin real-spin-compact" : "real-spin"}>
      <div
        className="real-spin-object"
        style={{
          transform: `translate3d(${translateX}px, ${translateY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
        }}
      >
        <img src={image} alt={alt} />
      </div>
    </div>
  );
}
