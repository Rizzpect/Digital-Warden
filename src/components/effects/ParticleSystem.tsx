
import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  alpha: number;
}

interface ParticleSystemProps {
  type: 'levelup' | 'quest-complete' | 'skill-unlock' | 'cosmic-bg';
  active: boolean;
  className?: string;
}

export const ParticleSystem = ({ type, active, className }: ParticleSystemProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas to match container
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles based on type
    initializeParticles(type, canvas);

    // Animation loop
    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      updateParticles(ctx, canvas, type);
      
      if (active) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [active, type]);

  const initializeParticles = (type: string, canvas: HTMLCanvasElement) => {
    particlesRef.current = [];

    switch (type) {
      case 'levelup':
        // Explosive burst of golden particles
        for (let i = 0; i < 50; i++) {
          particlesRef.current.push({
            x: canvas.width / 2,
            y: canvas.height / 2,
            vx: (Math.random() - 0.5) * 20,
            vy: (Math.random() - 0.5) * 20,
            life: 0,
            maxLife: 60 + Math.random() * 40,
            size: 2 + Math.random() * 4,
            color: '#FFD700',
            alpha: 1
          });
        }
        break;

      case 'quest-complete':
        // Spiraling energy particles
        for (let i = 0; i < 30; i++) {
          const angle = (i / 30) * Math.PI * 2;
          particlesRef.current.push({
            x: canvas.width / 2 + Math.cos(angle) * 50,
            y: canvas.height / 2 + Math.sin(angle) * 50,
            vx: Math.cos(angle) * 2,
            vy: Math.sin(angle) * 2,
            life: 0,
            maxLife: 80,
            size: 1 + Math.random() * 2,
            color: '#60A5FA',
            alpha: 1
          });
        }
        break;

      case 'skill-unlock':
        // Constellation formation
        for (let i = 0; i < 20; i++) {
          particlesRef.current.push({
            x: canvas.width / 2 + (Math.random() - 0.5) * 200,
            y: canvas.height / 2 + (Math.random() - 0.5) * 200,
            vx: 0,
            vy: 0,
            life: 0,
            maxLife: 120,
            size: 1 + Math.random() * 3,
            color: '#A855F7',
            alpha: 0
          });
        }
        break;

      case 'cosmic-bg':
        // Floating cosmic dust
        for (let i = 0; i < 80; i++) {
          particlesRef.current.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            life: 0,
            maxLife: Infinity,
            size: 0.5 + Math.random() * 1.5,
            color: '#3B82F6',
            alpha: 0.3 + Math.random() * 0.4
          });
        }
        break;
    }
  };

  const updateParticles = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, type: string) => {
    particlesRef.current.forEach((particle, index) => {
      particle.life++;
      
      // Update position
      particle.x += particle.vx;
      particle.y += particle.vy;

      // Update alpha based on life
      if (particle.maxLife !== Infinity) {
        particle.alpha = 1 - (particle.life / particle.maxLife);
      }

      // Type-specific updates
      switch (type) {
        case 'levelup':
          particle.vy += 0.2; // Gravity
          particle.vx *= 0.98; // Air resistance
          break;

        case 'quest-complete':
          // Spiral motion
          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2;
          const dx = particle.x - centerX;
          const dy = particle.y - centerY;
          const angle = Math.atan2(dy, dx) + 0.1;
          const distance = Math.sqrt(dx * dx + dy * dy) * 0.95;
          particle.x = centerX + Math.cos(angle) * distance;
          particle.y = centerY + Math.sin(angle) * distance;
          break;

        case 'skill-unlock':
          // Pulsing effect
          particle.alpha = 0.5 + Math.sin(particle.life * 0.1) * 0.5;
          break;

        case 'cosmic-bg':
          // Wrap around edges
          if (particle.x < 0) particle.x = canvas.width;
          if (particle.x > canvas.width) particle.x = 0;
          if (particle.y < 0) particle.y = canvas.height;
          if (particle.y > canvas.height) particle.y = 0;
          
          // Subtle pulsing
          particle.alpha = 0.2 + Math.sin(particle.life * 0.02) * 0.2;
          break;
      }

      // Draw particle
      ctx.save();
      ctx.globalAlpha = Math.max(0, particle.alpha);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add glow effect
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = particle.size * 2;
      ctx.fill();
      ctx.restore();

      // Remove dead particles
      if (particle.life >= particle.maxLife) {
        particlesRef.current.splice(index, 1);
      }
    });
  };

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none ${className || ''}`}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: active ? 50 : -1
      }}
    />
  );
};
