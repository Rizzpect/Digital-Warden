
import { useState, useEffect } from 'react';
import { ParticleSystem } from './ParticleSystem';
import { soundSystem } from '@/lib/soundSystem';
import { Timer, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FlowStateProps {
  isActive: boolean;
  duration: number; // in minutes
  onStart: () => void;
  onEnd: () => void;
}

export const FlowState = ({ isActive, duration, onStart, onEnd }: FlowStateProps) => {
  const [timeRemaining, setTimeRemaining] = useState(duration * 60);
  const [ambientSource, setAmbientSource] = useState<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    if (isActive) {
      // Start ambient sound
      const source = soundSystem.startAmbient('ambient-flow');
      setAmbientSource(source);
      
      // Start timer
      const interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            onEnd();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        clearInterval(interval);
        if (source) {
          source.stop();
        }
      };
    } else {
      setTimeRemaining(duration * 60);
      if (ambientSource) {
        ambientSource.stop();
        setAmbientSource(null);
      }
    }
  }, [isActive, duration, onEnd]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isActive) {
    return (
      <div className="fixed bottom-8 right-8 z-50">
        <Button
          onClick={onStart}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700
                   text-white px-6 py-3 rounded-xl shadow-lg shadow-purple-500/25 border border-purple-400/30"
        >
          <Zap className="w-5 h-5 mr-2" />
          Enter Flow State ({duration}m)
        </Button>
      </div>
    );
  }

  return (
    <>
      {/* Cosmic background overlay */}
      <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm pointer-events-none">
        <ParticleSystem type="cosmic-bg" active={true} />
        
        {/* Subtle vignette effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30" />
      </div>

      {/* Flow state indicator */}
      <div className="fixed top-8 right-8 z-50">
        <div className="bg-gradient-to-br from-purple-900/90 to-blue-900/90 backdrop-blur-xl 
                      border border-purple-400/30 rounded-xl p-4 shadow-2xl shadow-purple-500/20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
            <span className="text-purple-300 font-semibold">Flow State Active</span>
          </div>
          
          <div className="flex items-center gap-2 text-white">
            <Timer className="w-4 h-4" />
            <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
          </div>
          
          {/* Progress bar */}
          <div className="mt-3 w-32 h-1 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-400 to-blue-400 transition-all duration-1000"
              style={{ 
                width: `${((duration * 60 - timeRemaining) / (duration * 60)) * 100}%` 
              }}
            />
          </div>
          
          <Button
            onClick={onEnd}
            size="sm"
            variant="outline"
            className="mt-3 w-full text-xs border-purple-400/30 hover:bg-purple-400/10"
          >
            End Session
          </Button>
        </div>
      </div>

      {/* Breathing guide */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-black/60 backdrop-blur-sm border border-blue-400/30 rounded-full p-4">
          <div className="w-16 h-16 border-2 border-blue-400/50 rounded-full relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 
                          rounded-full animate-pulse" />
            <div className="absolute inset-2 border border-blue-300/30 rounded-full animate-ping" />
          </div>
        </div>
      </div>
    </>
  );
};
