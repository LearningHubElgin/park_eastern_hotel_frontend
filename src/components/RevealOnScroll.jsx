import React, { useEffect, useRef, useState } from 'react';

export default function RevealOnScroll({
  children,
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      setSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: 0.02,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => setSettled(true), 750 + delay);
    return () => clearTimeout(timer);
  }, [isVisible, delay]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: settled ? '0ms' : `${delay}ms` }}
      className={`reveal-block ${
        settled
          ? 'opacity-100'
          : `transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`
      } ${className}`}
    >
      {children}
    </div>
  );
}
