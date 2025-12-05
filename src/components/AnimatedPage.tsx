import React, { useEffect, useRef, ReactNode } from 'react';
import gsap from 'gsap';

interface AnimatedPageProps {
  children: ReactNode;
  className?: string;
}

const AnimatedPage: React.FC<AnimatedPageProps> = ({ children, className = '' }) => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pageRef.current) {
      gsap.fromTo(
        pageRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div ref={pageRef} className={className}>
      {children}
    </div>
  );
};

export default AnimatedPage;
