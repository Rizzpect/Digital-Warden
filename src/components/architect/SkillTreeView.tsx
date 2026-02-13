
import { useState, useEffect } from 'react';
import { Star, Brain, Zap, Target, Eye, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  xp: number;
  xpToNext: number;
  description: string;
  icon: string;
  unlocked: boolean;
  abilities: Array<{
    name: string;
    description: string;
    unlockLevel: number;
    unlocked: boolean;
  }>;
}

export const SkillTreeView = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [newSkillName, setNewSkillName] = useState('');

  useEffect(() => {
    // Load skills from localStorage
    const savedSkills = localStorage.getItem('ascendant_skills');
    if (savedSkills) {
      setSkills(JSON.parse(savedSkills));
    } else {
      // Initialize with some default skills
      const defaultSkills: Skill[] = [
        {
          id: 'time_management',
          name: 'Time Management',
          category: 'Productivity',
          level: 1,
          xp: 0,
          xpToNext: 100,
          description: 'Master the art of time allocation and productivity',
          icon: 'clock',
          unlocked: true,
          abilities: [
            { name: 'Flow State', description: 'Enter deep focus mode', unlockLevel: 5, unlocked: false },
            { name: 'Time Dilation', description: 'Slow down perception during deadlines', unlockLevel: 10, unlocked: false }
          ]
        },
        {
          id: 'learning',
          name: 'Rapid Learning',
          category: 'Intelligence',
          level: 1,
          xp: 0,
          xpToNext: 100,
          description: 'Accelerate knowledge acquisition and retention',
          icon: 'brain',
          unlocked: true,
          abilities: [
            { name: 'Speed Reading', description: 'Process text at superhuman speeds', unlockLevel: 3, unlocked: false },
            { name: 'Memory Palace', description: 'Perfect recall of learned information', unlockLevel: 7, unlocked: false }
          ]
        }
      ];
      setSkills(defaultSkills);
      localStorage.setItem('ascendant_skills', JSON.stringify(defaultSkills));
    }
  }, []);

  const addXPToSkill = (skillId: string, xpAmount: number) => {
    const newSkills = skills.map(skill => {
      if (skill.id === skillId) {
        const newXP = skill.xp + xpAmount;
        let newLevel = skill.level;
        let remainingXP = newXP;
        
        // Level up logic
        while (remainingXP >= skill.xpToNext && newLevel < 50) {
          remainingXP -= skill.xpToNext;
          newLevel++;
          
          // Check for ability unlocks
          skill.abilities.forEach(ability => {
            if (ability.unlockLevel === newLevel) {
              ability.unlocked = true;
              toast(`🌟 Ability Unlocked: ${ability.name}!`, {
                description: ability.description
              });
            }
          });
        }

        if (newLevel > skill.level) {
          toast(`📈 Level Up! ${skill.name} is now Level ${newLevel}!`);
        }

        return {
          ...skill,
          level: newLevel,
          xp: remainingXP,
          xpToNext: Math.floor(100 * Math.pow(1.2, newLevel - 1))
        };
      }
      return skill;
    });

    setSkills(newSkills);
    localStorage.setItem('ascendant_skills', JSON.stringify(newSkills));
  };

  const createNewSkill = () => {
    if (!newSkillName.trim()) return;

    const newSkill: Skill = {
      id: `skill_${Date.now()}`,
      name: newSkillName,
      category: 'Custom',
      level: 1,
      xp: 0,
      xpToNext: 100,
      description: `Master the art of ${newSkillName}`,
      icon: 'star',
      unlocked: true,
      abilities: [
        { name: 'Novice Mastery', description: `Basic proficiency in ${newSkillName}`, unlockLevel: 5, unlocked: false },
        { name: 'Expert Insight', description: `Advanced understanding of ${newSkillName}`, unlockLevel: 10, unlocked: false }
      ]
    };

    const newSkills = [...skills, newSkill];
    setSkills(newSkills);
    localStorage.setItem('ascendant_skills', JSON.stringify(newSkills));
    setNewSkillName('');
    toast(`Skill "${newSkillName}" added to your constellation!`);
  };

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'brain': return <Brain className="w-6 h-6" />;
      case 'clock': return <Target className="w-6 h-6" />;
      case 'eye': return <Eye className="w-6 h-6" />;
      case 'zap': return <Zap className="w-6 h-6" />;
      default: return <Star className="w-6 h-6" />;
    }
  };

  const getSkillColor = (level: number) => {
    if (level >= 20) return 'text-yellow-400 border-yellow-400/50';
    if (level >= 10) return 'text-purple-400 border-purple-400/50';
    if (level >= 5) return 'text-blue-400 border-blue-400/50';
    return 'text-green-400 border-green-400/50';
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Star className="w-12 h-12 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-purple-400 bg-clip-text text-transparent">
              Skill Constellation
            </h1>
          </div>
          <p className="text-xl text-gray-300">
            Map your journey to mastery
          </p>
        </div>

        {/* Add New Skill */}
        <div className="bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 mb-8">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-300 mb-2">Discover New Skill</label>
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g., Python Programming, Guitar Playing, Public Speaking"
                className="w-full px-4 py-2 bg-slate-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400"
                onKeyPress={(e) => e.key === 'Enter' && createNewSkill()}
              />
            </div>
            <Button onClick={createNewSkill} className="bg-gradient-to-r from-yellow-600 to-purple-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Skill
            </Button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className={`bg-black/40 backdrop-blur-sm border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-105 ${getSkillColor(skill.level)}`}
              onClick={() => setSelectedSkill(selectedSkill === skill.id ? null : skill.id)}
            >
              {/* Skill Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-current/20 ${getSkillColor(skill.level)}`}>
                  {getSkillIcon(skill.icon)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                  <p className="text-sm text-gray-400">{skill.category}</p>
                </div>
              </div>

              {/* Level and XP */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold">Level {skill.level}</span>
                  <span className="text-sm text-gray-400">{skill.xp}/{skill.xpToNext} XP</span>
                </div>
                <Progress value={(skill.xp / skill.xpToNext) * 100} className="h-2" />
              </div>

              {/* Description */}
              <p className="text-sm text-gray-300 mb-4">{skill.description}</p>

              {/* Quick XP Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  addXPToSkill(skill.id, 25);
                }}
                size="sm"
                className="w-full mb-4"
                variant="outline"
              >
                <Zap className="w-4 h-4 mr-1" />
                +25 XP (Practice Session)
              </Button>

              {/* Abilities */}
              {selectedSkill === skill.id && (
                <div className="border-t border-gray-700/50 pt-4">
                  <h4 className="font-semibold text-white mb-3">Abilities</h4>
                  <div className="space-y-2">
                    {skill.abilities.map((ability, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          ability.unlocked
                            ? 'border-green-500/50 bg-green-900/20'
                            : 'border-gray-600/50 bg-gray-800/20'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className={`font-medium ${ability.unlocked ? 'text-green-300' : 'text-gray-400'}`}>
                            {ability.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            Lv. {ability.unlockLevel}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">{ability.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
