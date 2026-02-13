
import { useState } from 'react';
import { Target, Plus, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface QuestCreatorProps {
  onCreateQuest: (quest: any) => void;
}

export const QuestCreator = ({ onCreateQuest }: QuestCreatorProps) => {
  const [questTitle, setQuestTitle] = useState('');
  const [questDescription, setQuestDescription] = useState('');
  const [questType, setQuestType] = useState<'daily' | 'weekly' | 'epic'>('daily');
  const [xpReward, setXpReward] = useState(10);

  const createQuest = () => {
    if (!questTitle.trim()) {
      toast('Quest title is required!');
      return;
    }

    const newQuest = {
      id: `quest_${Date.now()}`,
      title: questTitle,
      description: questDescription,
      type: questType,
      xpReward,
      status: 'active' as const,
      created: new Date(),
      dueDate: questType === 'daily' ? new Date(Date.now() + 24 * 60 * 60 * 1000) : null
    };

    // Save to localStorage
    const existingQuests = JSON.parse(localStorage.getItem('ascendant_quests') || '[]');
    const updatedQuests = [newQuest, ...existingQuests];
    localStorage.setItem('ascendant_quests', JSON.stringify(updatedQuests));

    onCreateQuest(newQuest);
    toast(`${questType.toUpperCase()} Quest "${questTitle}" created!`);
    
    // Reset form
    setQuestTitle('');
    setQuestDescription('');
    setXpReward(10);
  };

  const getQuestTypeColor = (type: string) => {
    switch (type) {
      case 'daily': return 'text-blue-400 border-blue-400/30';
      case 'weekly': return 'text-purple-400 border-purple-400/30';
      case 'epic': return 'text-yellow-400 border-yellow-400/30';
      default: return 'text-gray-400 border-gray-400/30';
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Target className="w-12 h-12 text-blue-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Quest Forge
            </h1>
          </div>
          <p className="text-xl text-gray-300">
            Shape your destiny through purposeful action
          </p>
        </div>

        {/* Quest Creation Form */}
        <div className="bg-black/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Create New Quest</h2>
          
          {/* Quest Type Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Quest Type</label>
            <div className="flex gap-4">
              {['daily', 'weekly', 'epic'].map((type) => (
                <button
                  key={type}
                  onClick={() => setQuestType(type as any)}
                  className={`px-6 py-3 rounded-lg border-2 transition-all duration-200 ${
                    questType === type
                      ? getQuestTypeColor(type) + ' bg-current/10'
                      : 'text-gray-400 border-gray-600/30 hover:border-gray-500/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {type === 'daily' && <Clock className="w-4 h-4" />}
                    {type === 'weekly' && <Target className="w-4 h-4" />}
                    {type === 'epic' && <Zap className="w-4 h-4" />}
                    <span className="capitalize font-medium">{type}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quest Title */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Quest Title</label>
            <Input
              value={questTitle}
              onChange={(e) => setQuestTitle(e.target.value)}
              placeholder="e.g., 'Master the Art of Focus', 'Complete Project Milestone'"
              className="bg-slate-800/50 border-gray-600/50 text-white placeholder-gray-400"
            />
          </div>

          {/* Quest Description */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <Textarea
              value={questDescription}
              onChange={(e) => setQuestDescription(e.target.value)}
              placeholder="Describe your quest objectives and success criteria..."
              className="bg-slate-800/50 border-gray-600/50 text-white placeholder-gray-400 min-h-[100px]"
            />
          </div>

          {/* XP Reward */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-2">XP Reward</label>
            <Input
              type="number"
              value={xpReward}
              onChange={(e) => setXpReward(Number(e.target.value))}
              min="1"
              max="1000"
              className="bg-slate-800/50 border-gray-600/50 text-white w-32"
            />
            <p className="text-sm text-gray-500 mt-1">
              Recommended: Daily (10-25), Weekly (50-100), Epic (200-500)
            </p>
          </div>

          {/* Create Button */}
          <Button
            onClick={createQuest}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 py-3 text-lg font-semibold"
          >
            <Plus className="w-5 h-5 mr-2" />
            Forge Quest
          </Button>
        </div>

        {/* Quest Guidelines */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-800/30 border border-blue-500/20 rounded-lg p-6">
            <Clock className="w-8 h-8 text-blue-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Daily Quests</h3>
            <p className="text-gray-400 text-sm">
              Build consistency. Small, achievable tasks that compound over time.
            </p>
          </div>
          
          <div className="bg-slate-800/30 border border-purple-500/20 rounded-lg p-6">
            <Target className="w-8 h-8 text-purple-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Weekly Quests</h3>
            <p className="text-gray-400 text-sm">
              Meaningful progress. Larger goals that require sustained effort.
            </p>
          </div>
          
          <div className="bg-slate-800/30 border border-yellow-500/20 rounded-lg p-6">
            <Zap className="w-8 h-8 text-yellow-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Epic Quests</h3>
            <p className="text-gray-400 text-sm">
              Life-changing achievements. Major milestones that define your journey.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
