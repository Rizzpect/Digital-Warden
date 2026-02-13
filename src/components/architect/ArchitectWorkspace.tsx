
import { useState, useEffect } from 'react';
import { Plus, Search, FileText, Target, Star, Book } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BlockEditor } from './BlockEditor';
import { QuestCreator } from './QuestCreator';
import { SkillTreeView } from './SkillTreeView';

interface Block {
  id: string;
  type: 'text' | 'quest' | 'skill' | 'project';
  content: string;
  metadata?: any;
  created: Date;
  updated: Date;
}

export const ArchitectWorkspace = () => {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [activeView, setActiveView] = useState<'notes' | 'quests' | 'skills'>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);

  useEffect(() => {
    // Load blocks from localStorage
    const savedBlocks = localStorage.getItem('ascendant_architect_blocks');
    if (savedBlocks) {
      setBlocks(JSON.parse(savedBlocks));
    }
  }, []);

  const saveBlocks = (newBlocks: Block[]) => {
    setBlocks(newBlocks);
    localStorage.setItem('ascendant_architect_blocks', JSON.stringify(newBlocks));
  };

  const createNewBlock = (type: Block['type'] = 'text') => {
    const newBlock: Block = {
      id: `block_${Date.now()}`,
      type,
      content: '',
      created: new Date(),
      updated: new Date()
    };
    
    const newBlocks = [newBlock, ...blocks];
    saveBlocks(newBlocks);
    setSelectedBlock(newBlock.id);
  };

  const updateBlock = (blockId: string, content: string, metadata?: any) => {
    const newBlocks = blocks.map(block => 
      block.id === blockId 
        ? { ...block, content, metadata, updated: new Date() }
        : block
    );
    saveBlocks(newBlocks);
  };

  const deleteBlock = (blockId: string) => {
    const newBlocks = blocks.filter(block => block.id !== blockId);
    saveBlocks(newBlocks);
    if (selectedBlock === blockId) {
      setSelectedBlock(null);
    }
  };

  const filteredBlocks = blocks.filter(block => {
    if (!searchQuery) return true;
    return block.content.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getViewBlocks = () => {
    switch (activeView) {
      case 'quests':
        return filteredBlocks.filter(block => block.type === 'quest');
      case 'skills':
        return filteredBlocks.filter(block => block.type === 'skill');
      default:
        return filteredBlocks;
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-900 overflow-hidden">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-black/80 backdrop-blur-xl border-r border-purple-500/30 overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-700/50">
          <h2 className="text-2xl font-bold text-white mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            The Architect
          </h2>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search your mind palace..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-800/50 border-gray-600/50 text-white placeholder-gray-400"
            />
          </div>

          {/* View Tabs */}
          <div className="flex gap-1 mb-4">
            <Button
              variant={activeView === 'notes' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('notes')}
              className="flex-1"
            >
              <FileText className="w-4 h-4 mr-1" />
              Notes
            </Button>
            <Button
              variant={activeView === 'quests' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('quests')}
              className="flex-1"
            >
              <Target className="w-4 h-4 mr-1" />
              Quests
            </Button>
            <Button
              variant={activeView === 'skills' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveView('skills')}
              className="flex-1"
            >
              <Star className="w-4 h-4 mr-1" />
              Skills
            </Button>
          </div>

          {/* Create New Block */}
          <Button
            onClick={() => createNewBlock()}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Plus className="w-4 h-4 mr-2" />
            New {activeView === 'notes' ? 'Note' : activeView === 'quests' ? 'Quest' : 'Skill'}
          </Button>
        </div>

        {/* Block List */}
        <div className="p-4 space-y-2">
          {getViewBlocks().map((block) => (
            <div
              key={block.id}
              onClick={() => setSelectedBlock(block.id)}
              className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                selectedBlock === block.id
                  ? 'bg-purple-900/30 border border-purple-500/50'
                  : 'bg-slate-800/30 hover:bg-slate-700/50 border border-gray-700/30'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                {block.type === 'quest' && <Target className="w-4 h-4 text-blue-400" />}
                {block.type === 'skill' && <Star className="w-4 h-4 text-yellow-400" />}
                {block.type === 'text' && <FileText className="w-4 h-4 text-gray-400" />}
                {block.type === 'project' && <Book className="w-4 h-4 text-green-400" />}
                <span className="text-sm font-medium text-white truncate">
                  {block.content ? block.content.slice(0, 30) + '...' : 'Untitled'}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                {block.updated.toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-80 h-full overflow-hidden">
        {selectedBlock ? (
          <BlockEditor
            block={blocks.find(b => b.id === selectedBlock)!}
            onUpdate={updateBlock}
            onDelete={deleteBlock}
          />
        ) : activeView === 'quests' ? (
          <QuestCreator onCreateQuest={(quest) => createNewBlock('quest')} />
        ) : activeView === 'skills' ? (
          <SkillTreeView />
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center text-gray-400">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-xl">Select a block to begin</p>
              <p className="text-sm mt-2">Your mind palace awaits...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
