import { useState, useEffect } from 'react';
import { User, Zap, Brain, Target, Eye, Heart } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { LevelUpSequence } from '@/components/effects/LevelUpSequence';
import { FlowState } from '@/components/effects/FlowState';
import { soundSystem } from '@/lib/soundSystem';

interface UserStats {
  level: number;
  xp: number;
  xpToNext: number;
  title: string;
  stats: {
    strength: number;
    intelligence: number;
    agility: number;
    perception: number;
    vitality: number;
  };
}

export const StatusWindow = () => {
  const [userStats, setUserStats] = useState<UserStats>({
    level: 1,
    xp: 0,
    xpToNext: 100,
    title: "Awakened Novice",
    stats: {
      strength: 10,
      intelligence: 10,
      agility: 10,
      perception: 10,
      vitality: 100
    }
  });

  const [showLevelUp, setShowLevelUp] = useState(false);
  const [flowStateActive, setFlowStateActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Load user stats from localStorage
    const savedStats = localStorage.getItem('ascendant_user_stats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
  }, []);

  const handleLevelUp = () => {
    setShowLevelUp(true);
  };

  const handleStatIncrease = (stat: keyof UserStats['stats'], amount: number) => {
    soundSystem.play('skill-unlock', 0.6);
    
    setUserStats(prev => ({
      ...prev,
      stats: {
        ...prev.stats,
        [stat]: prev.stats[stat] + amount
      }
    }));
  };

  const StatBar = ({ 
    icon: Icon, 
    label, 
    value, 
    color, 
    isVitality = false,
    statKey
  }: { 
    icon: any, 
    label: string, 
    value: number, 
    color: string,
    isVitality?: boolean,
    statKey?: keyof UserStats['stats']
  }) => (
    <div 
      className="group relative flex items-center gap-3 p-3 bg-black/20 rounded-lg border border-gray-700/50
               hover:border-purple-400/30 transition-all duration-300 hover:bg-black/30 cursor-pointer"
      onClick={() => statKey && !isVitality && handleStatIncrease(statKey, 1)}
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 
                    rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <Icon className={`w-5 h-5 ${color} group-hover:scale-110 transition-transform duration-200`} />
      <div className="flex-1 relative z-10">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
            {label}
          </span>
          <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
            {isVitality ? `${value}/100` : value}
          </span>
        </div>
        {isVitality && (
          <Progress 
            value={value} 
            className="h-2 group-hover:h-3 transition-all duration-200" 
          />
        )}
      </div>
      
      {/* Click indicator */}
      {!isVitality && (
        <div className="absolute top-1 right-1 w-2 h-2 bg-blue-400/50 rounded-full 
                      opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
      )}
    </div>
  );

  return (
    <>
      <div className="min-h-screen p-8 relative">
        {/* Floating Status Window */}
        <div 
          className="fixed top-8 left-8 w-80 bg-gradient-to-br from-slate-900/95 via-purple-900/20 to-slate-800/95 
                     backdrop-blur-xl border border-purple-500/30 rounded-xl shadow-2xl shadow-purple-500/10
                     transform transition-all duration-300 hover:scale-105 hover:shadow-purple-500/20"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Animated border glow */}
          <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-purple-500/20 
                         transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} 
               style={{ padding: '1px' }}>
            <div className="w-full h-full bg-gradient-to-br from-slate-900/95 via-purple-900/20 to-slate-800/95 rounded-xl" />
          </div>
          
          <div className="relative z-10">
            {/* Header */}
            <div className="p-6 border-b border-gray-700/50">
              <div className="flex items-center gap-3 mb-2">
                <div className="relative w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full 
                              flex items-center justify-center group-hover:scale-110 transition-transform">
                  <User className="w-5 h-5 text-white" />
                  {/* Pulsing ring */}
                  <div className="absolute inset-0 rounded-full border-2 border-purple-400/50 animate-ping" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Hunter</h2>
                  <p className="text-sm text-purple-300 animate-pulse">{userStats.title}</p>
                </div>
              </div>
              
              {/* Level and XP */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-yellow-400 hover:text-yellow-300 transition-colors cursor-pointer"
                        onClick={handleLevelUp}>
                    Level {userStats.level}
                  </span>
                  <span className="text-sm text-gray-400">
                    {userStats.xp}/{userStats.xpToNext} XP
                  </span>
                </div>
                <div className="relative">
                  <Progress 
                    value={(userStats.xp / userStats.xpToNext) * 100} 
                    className="h-3 transition-all duration-500"
                  />
                  {/* XP gain animation overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent
                                opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-full" />
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="p-6 space-y-3">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 
                           hover:text-purple-300 transition-colors">
                Core Attributes
              </h3>
              
              <StatBar 
                icon={Zap} 
                label="Strength [STR]" 
                value={userStats.stats.strength}
                color="text-red-400"
                statKey="strength"
              />
              
              <StatBar 
                icon={Brain} 
                label="Intelligence [INT]" 
                value={userStats.stats.intelligence}
                color="text-blue-400"
                statKey="intelligence"
              />
              
              <StatBar 
                icon={Target} 
                label="Agility [AGI]" 
                value={userStats.stats.agility}
                color="text-green-400"
                statKey="agility"
              />
              
              <StatBar 
                icon={Eye} 
                label="Perception [SEN]" 
                value={userStats.stats.perception}
                color="text-purple-400"
                statKey="perception"
              />
              
              <StatBar 
                icon={Heart} 
                label="Vitality [VIT]" 
                value={userStats.stats.vitality}
                color="text-pink-400"
                isVitality={true}
              />
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-700/50 bg-black/20">
              <p className="text-xs text-gray-500 text-center hover:text-gray-400 transition-colors">
                "The journey of a thousand levels begins with a single quest."
              </p>
            </div>
          </div>
        </div>

        {/* Flow State Component */}
        <FlowState
          isActive={flowStateActive}
          duration={25} // 25 minute flow sessions
          onStart={() => setFlowStateActive(true)}
          onEnd={() => setFlowStateActive(false)}
        />

        {/* Main Content Area */}
        <div className="ml-96 p-8">
          <div className="text-center text-white">
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Welcome to Project Ascendant
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Your transformation begins now, Hunter.
            </p>
            
            <div className="bg-slate-800/50 rounded-xl p-8 border border-purple-500/20">
              <h2 className="text-2xl font-semibold mb-4 text-purple-300">
                System Status: Online
              </h2>
              <p className="text-gray-400 leading-relaxed">
                The Awakening is complete. Your Status Window is now active and monitoring your progress. 
                As you grow stronger, your attributes will reflect your real-world achievements.
              </p>
              
              <div className="mt-6 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-300">
                  <strong>Next Phase:</strong> Quest System and The Architect workspace are coming online...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Level Up Sequence */}
      <LevelUpSequence
        isActive={showLevelUp}
        newLevel={userStats.level + 1}
        onComplete={() => {
          setShowLevelUp(false);
          setUserStats(prev => ({ ...prev, level: prev.level + 1 }));
        }}
      />
    </>
  );
};
