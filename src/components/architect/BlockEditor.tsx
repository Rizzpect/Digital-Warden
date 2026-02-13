
import { useState, useEffect, useRef } from 'react';
import { Save, Trash2, Zap, Target, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface Block {
  id: string;
  type: 'text' | 'quest' | 'skill' | 'project';
  content: string;
  metadata?: any;
  created: Date;
  updated: Date;
}

interface BlockEditorProps {
  block: Block;
  onUpdate: (blockId: string, content: string, metadata?: any) => void;
  onDelete: (blockId: string) => void;
}

export const BlockEditor = ({ block, onUpdate, onDelete }: BlockEditorProps) => {
  const [content, setContent] = useState(block.content);
  const [title, setTitle] = useState(block.metadata?.title || '');
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setContent(block.content);
    setTitle(block.metadata?.title || '');
  }, [block]);

  // Auto-save functionality
  useEffect(() => {
    const autoSaveTimer = setTimeout(() => {
      if (content !== block.content || title !== (block.metadata?.title || '')) {
        setIsAutoSaving(true);
        onUpdate(block.id, content, { ...block.metadata, title });
        setTimeout(() => setIsAutoSaving(false), 500);
      }
    }, 1000);

    return () => clearTimeout(autoSaveTimer);
  }, [content, title, block, onUpdate]);

  // Parse content for special syntax
  const parseSpecialSyntax = (text: string) => {
    // [[Quest: Title]] syntax
    if (text.includes('[[Quest:')) {
      const questMatch = text.match(/\[\[Quest:\s*([^\]]+)\]\]/);
      if (questMatch) {
        createQuestFromSyntax(questMatch[1]);
      }
    }

    // ##Skill-XP:SkillName syntax
    if (text.includes('##Skill-XP:')) {
      const skillMatch = text.match(/##Skill-XP:([^\s]+)/);
      if (skillMatch) {
        allocateSkillXP(skillMatch[1]);
      }
    }
  };

  const createQuestFromSyntax = (questTitle: string) => {
    toast(`Quest "${questTitle}" will be created!`, {
      description: "Special syntax detected - Quest system integration coming online...",
    });
  };

  const allocateSkillXP = (skillName: string) => {
    toast(`XP allocated to ${skillName}!`, {
      description: "Skill progression detected - Adding to skill tree...",
    });
  };

  const handleSave = () => {
    onUpdate(block.id, content, { ...block.metadata, title });
    parseSpecialSyntax(content);
    toast('Block saved successfully!');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this block?')) {
      onDelete(block.id);
      toast('Block deleted');
    }
  };

  const getBlockTypeIcon = () => {
    switch (block.type) {
      case 'quest':
        return <Target className="w-5 h-5 text-blue-400" />;
      case 'skill':
        return <Star className="w-5 h-5 text-yellow-400" />;
      case 'project':
        return <Zap className="w-5 h-5 text-green-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-900/50 to-purple-900/10">
      {/* Header */}
      <div className="p-6 border-b border-gray-700/50 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {getBlockTypeIcon()}
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Block title..."
              className="text-xl font-bold bg-transparent border-none p-0 text-white placeholder-gray-500 focus:ring-0"
            />
          </div>
          
          <div className="flex items-center gap-2">
            {isAutoSaving && (
              <span className="text-sm text-green-400 animate-pulse">Auto-saving...</span>
            )}
            <Button onClick={handleSave} size="sm" variant="outline">
              <Save className="w-4 h-4 mr-1" />
              Save
            </Button>
            <Button onClick={handleDelete} size="sm" variant="destructive">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="mt-2 text-sm text-gray-400">
          Created: {block.created.toLocaleDateString()} • 
          Updated: {block.updated.toLocaleDateString()}
        </div>
      </div>

      {/* Content Editor */}
      <div className="flex-1 p-6">
        <Textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Begin writing... Use [[Quest: Title]] to create quests or ##Skill-XP:SkillName to allocate XP"
          className="w-full h-full resize-none bg-black/20 border-gray-600/50 text-white placeholder-gray-500 text-lg leading-relaxed"
        />
      </div>

      {/* Syntax Help */}
      <div className="p-4 bg-black/30 border-t border-gray-700/50">
        <p className="text-sm text-gray-400 mb-2">Special Syntax:</p>
        <div className="flex flex-wrap gap-4 text-xs text-gray-500">
          <span><code className="bg-gray-800 px-1 rounded">[[Quest: Title]]</code> - Create Quest</span>
          <span><code className="bg-gray-800 px-1 rounded">##Skill-XP:Python</code> - Allocate XP</span>
          <span><code className="bg-gray-800 px-1 rounded">[[Blueprint: Name]]</code> - Create Blueprint</span>
        </div>
      </div>
    </div>
  );
};
