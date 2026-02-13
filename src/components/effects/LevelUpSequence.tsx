
import { useState, useEffect } from 'react';
import { ParticleSystem } from './ParticleSystem';
import { soundSystem } from '@/lib/soundSystem';

interface LevelUpSequenceProps {
  isActive: boolean;
  newLevel: number;
  onComplete: () => void;
}

export const LevelUpSequence = ({ isActive, newLevel, onComplete }: LevelUpSequenceProps) => {
  const [stage, setStage] = useState<'hidden' | 'flash' | 'reveal' | 'complete'>('hidden');

  useEffect(() => {
    if (!isActive) {
      setStage('hidden');
      return;
    }

    // Play sound
    soundSystem.play('level-up', 0.8);

    // Stage 1: Flash
    setStage('flash');
    
    const timer1 = setTimeout(() => {
      setStage('reveal');
    }, 300);

    const timer2 = setTimeout(() => {
      setStage('complete');
    }, 2700);

    const timer3 = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [isActive, onComplete]);

  if (stage === 'hidden') return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      {/* Background flash */}
      <div 
        className={`absolute inset-0 transition-all duration-300 ${
          stage === 'flash' 
            ? 'bg-yellow-400/20' 
            : 'bg-transparent'
        }`}
      />
      
      {/* Particle effects */}
      <ParticleSystem 
        type="levelup" 
        active={isActive} 
        className="absolute inset-0" 
      />
      
      {/* Level up text */}
      {stage === 'reveal' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center animate-scale-in">
            {/* Shattered glass effect background */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent 
                          transform rotate-12 animate-pulse" />
            
            <div className="relative z-10 bg-black/80 backdrop-blur-sm border-2 border-yellow-400/50 
                          rounded-xl p-8 shadow-2xl shadow-yellow-400/25">
              <div className="text-6xl font-bold text-yellow-400 mb-4 animate-pulse">
                LEVEL UP!
              </div>
              
              <div className="text-3xl text-white mb-2">
                Level {newLevel}
              </div>
              
              <div className="text-lg text-yellow-300 animate-fade-in">
                Your power grows stronger...
              </div>
              
              {/* Radiating lines effect */}
              <div className="absolute inset-0 overflow-hidden rounded-xl">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-px h-full bg-gradient-to-b from-transparent via-yellow-400/50 to-transparent
                             animate-pulse"
                    style={{
                      left: '50%',
                      transformOrigin: 'bottom',
                      transform: `rotate(${i * 30}deg)`,
                      animationDelay: `${i * 100}ms`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
