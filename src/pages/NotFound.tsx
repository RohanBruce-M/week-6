import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Home, AlertCircle } from 'lucide-react';
import AnimatedPage from '@/components/AnimatedPage';

const NotFound: React.FC = () => {
  const numberRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (numberRef.current) {
      gsap.fromTo(numberRef.current,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' }
      );
    }
  }, []);

  return (
    <AnimatedPage className="min-h-screen pt-16 flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-info/5" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-destructive/10 mb-6">
          <AlertCircle className="w-8 h-8 text-destructive" />
        </div>
        
        <h1 
          ref={numberRef}
          className="font-display text-8xl md:text-9xl font-bold gradient-text mb-4"
        >
          404
        </h1>
        
        <h2 className="font-display text-2xl md:text-3xl font-semibold mb-4">
          Page Not Found
        </h2>
        
        <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </Link>
      </div>
    </AnimatedPage>
  );
};

export default NotFound;
