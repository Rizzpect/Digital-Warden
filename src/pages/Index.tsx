
import { useState, useEffect } from 'react';
import { AwakeningSequence } from '@/components/awakening/AwakeningSequence';
import { StatusWindow } from '@/components/status/StatusWindow';
import { ArchitectWorkspace } from '@/components/architect/ArchitectWorkspace';
import { ParticleSystem } from '@/components/effects/ParticleSystem';
import { Button } from '@/components/ui/button';
import { BookOpen, Target, Star, Volume2, VolumeX } from 'lucide-react';
import { soundSystem } from '@/lib/soundSystem';

const Index = () => {
  const [hasAwakened, setHasAwakened] = useState(false);
  const [showStatusWindow, setShowStatusWindow] = useState(false);
  const [currentView, setCurrentView] = useState<'main' | 'architect'>('main');
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    // Check if user has already completed awakening
    const awakened = localStorage.getItem('ascendant_awakened');
    if (awakened === 'true') {
      setHasAwakened(true);
      setShowStatusWindow(true);
    }

    // Initialize sound system
    soundSystem.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const handleAwakeningComplete = () => {
    localStorage.setItem('ascendant_awakened', 'true');
    setHasAwakened(true);
    
    // Dramatic pause before showing status window
    setTimeout(() => {
      setShowStatusWindow(true);
    }, 2000);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    soundSystem.setEnabled(!soundEnabled);
    soundSystem.play('ui-click', 0.5);
  };

  if (currentView === 'architect') {
    return <ArchitectWorkspace />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Enhanced cosmic background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-black" />
        
        {/* Animated cosmic particles */}
        <ParticleSystem type="cosmic-bg" active={hasAwakened && showStatusWindow} />
        
        {/* Enhanced floating particles with different layers */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 80 }).map((_, i) => (
            <div
              key={`star-${i}`}
              className="absolute bg-blue-400/40 rounded-full animate-pulse"
              style={{
                width: `${1 + Math.random() * 2}px`,
                height: `${1 + Math.random() * 2}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
          
          {/* Larger, slower moving particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={`nebula-${i}`}
              className="absolute bg-purple-500/20 rounded-full animate-pulse"
              style={{
                width: `${3 + Math.random() * 5}px`,
                height: `${3 + Math.random() * 5}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 6}s`
              }}
            />
          ))}
        </div>

        {/* Subtle scanning lines effect */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent 
                        animate-pulse" style={{ top: '30%', animationDuration: '4s' }} />
          <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent 
                        animate-pulse" style={{ top: '70%', animationDuration: '6s', animationDelay: '2s' }} />
        </div>
      </div>

      {/* Sound control */}
      {hasAwakened && (
        <Button
          onClick={toggleSound}
          size="sm"
          variant="outline"
          className="fixed top-4 right-4 z-50 bg-black/50 border-purple-400/30 hover:bg-purple-900/50"
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </Button>
      )}

      {/* Content */}
      <div className="relative z-10">
        {!hasAwakened && (
          <AwakeningSequence onComplete={handleAwakeningComplete} />
        )}
        
        {hasAwakened && showStatusWindow && (
          <>
            <StatusWindow />
            
            {/* Main Content Area with enhanced effects */}
            <div className="ml-96 p-8">
              <div className="text-center text-white">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent
                             hover:from-purple-300 hover:to-blue-300 transition-all duration-500 cursor-default">
                  Welcome to Project Ascendant
                </h1>
                <p className="text-xl text-gray-300 mb-8 hover:text-gray-200 transition-colors">
                  Your transformation begins now, Hunter.
                </p>
                
                <div className="bg-slate-800/50 rounded-xl p-8 border border-purple-500/20 mb-8 
                              hover:border-purple-400/40 transition-all duration-500 hover:bg-slate-800/70
                              hover:shadow-2xl hover:shadow-purple-500/10">
                  <h2 className="text-2xl font-semibold mb-4 text-purple-300 hover:text-purple-200 transition-colors">
                    System Status: Online
                  </h2>
                  <p className="text-gray-400 leading-relaxed mb-6 hover:text-gray-300 transition-colors">
                    The Awakening is complete. Your Status Window is now active and monitoring your progress. 
                    Phase 3 systems are now online: Advanced particle effects, immersive soundscapes, and Flow State mode.
                  </p>
                  
                  {/* Enhanced Phase 3 Features */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="group bg-blue-900/20 border border-blue-500/30 rounded-lg p-4 
                                  hover:bg-blue-900/40 hover:border-blue-400/50 transition-all duration-300
                                  hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 cursor-pointer">
                      <BookOpen className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
                      <h3 className="font-semibold text-blue-300 mb-1 group-hover:text-blue-200 transition-colors">
                        The Architect
                      </h3>
                      <p className="text-sm text-blue-200/80 group-hover:text-blue-200 transition-colors">
                        Your digital mind palace
                      </p>
                    </div>
                    
                    <div className="group bg-purple-900/20 border border-purple-500/30 rounded-lg p-4 
                                  hover:bg-purple-900/40 hover:border-purple-400/50 transition-all duration-300
                                  hover:scale-105 hover:shadow-lg hover:shadow-purple-500/20 cursor-pointer">
                      <Target className="w-8 h-8 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                      <h3 className="font-semibold text-purple-300 mb-1 group-hover:text-purple-200 transition-colors">
                        Quest Forge
                      </h3>
                      <p className="text-sm text-purple-200/80 group-hover:text-purple-200 transition-colors">
                        Create and track your missions
                      </p>
                    </div>
                    
                    <div className="group bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4 
                                  hover:bg-yellow-900/40 hover:border-yellow-400/50 transition-all duration-300
                                  hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/20 cursor-pointer">
                      <Star className="w-8 h-8 text-yellow-400 mb-2 group-hover:scale-110 transition-transform" />
                      <h3 className="font-semibold text-yellow-300 mb-1 group-hover:text-yellow-200 transition-colors">
                        Skill Trees
                      </h3>
                      <p className="text-sm text-yellow-200/80 group-hover:text-yellow-200 transition-colors">
                        Map your path to mastery
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      soundSystem.play('ui-click');
                      setCurrentView('architect');
                    }}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 
                             text-lg px-8 py-3 hover:scale-105 transition-all duration-300 
                             hover:shadow-lg hover:shadow-purple-500/25"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    Enter The Architect
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Index;
