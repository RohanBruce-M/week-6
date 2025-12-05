import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: 'primary' | 'info' | 'warning' | 'success' | 'destructive';
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, variant, delay = 0 }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, delay, ease: 'back.out(1.7)' }
      );
    }

    if (valueRef.current) {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: value,
        duration: 1.5,
        delay: delay + 0.3,
        ease: 'power2.out',
        onUpdate: () => {
          if (valueRef.current) {
            valueRef.current.textContent = Math.round(obj.val).toString();
          }
        }
      });
    }
  }, [value, delay]);

  const variantStyles = {
    primary: 'from-primary/20 to-primary/5 border-primary/30',
    info: 'from-info/20 to-info/5 border-info/30',
    warning: 'from-warning/20 to-warning/5 border-warning/30',
    success: 'from-success/20 to-success/5 border-success/30',
    destructive: 'from-destructive/20 to-destructive/5 border-destructive/30',
  };

  const iconStyles = {
    primary: 'text-primary bg-primary/20',
    info: 'text-info bg-info/20',
    warning: 'text-warning bg-warning/20',
    success: 'text-success bg-success/20',
    destructive: 'text-destructive bg-destructive/20',
  };

  return (
    <div
      ref={cardRef}
      className={`relative p-6 rounded-xl border bg-gradient-to-br ${variantStyles[variant]} backdrop-blur-sm overflow-hidden group hover:scale-105 transition-transform duration-300`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <span ref={valueRef} className="text-4xl font-display font-bold text-foreground">0</span>
        </div>
        <div className={`p-3 rounded-xl ${iconStyles[variant]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    </div>
  );
};

export default StatCard;
