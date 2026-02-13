
import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

interface AwakeningSequenceProps {
  onComplete: () => void;
}

export const AwakeningSequence = ({ onComplete }: AwakeningSequenceProps) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const sequences = [
    {
      text: "SYSTEM INITIALIZATION...",
      delay: 100
    },
    {
      text: "QUANTUM NEURAL MATRIX: ONLINE",
      delay: 80
    },
    {
      text: "SCANNING FOR COMPATIBLE CONSCIOUSNESS...",
      delay: 60
    },
    {
      text: "MATCH FOUND.",
      delay: 150
    },
    {
      text: "",
      delay: 1000
    },
    {
      text: "You have been chosen.",
      delay: 100
    },
    {
      text: "The System recognizes potential within you that others cannot see.",
      delay: 60
    },
    {
      text: "You stand at the threshold of transformation.",
      delay: 80
    },
    {
      text: "Will you accept the awakening?",
      delay: 100
    }
  ];

  useEffect(() => {
    if (currentStep >= sequences.length) return;

    const sequence = sequences[currentStep];
    setDisplayedText('');
    setIsTyping(true);

    let index = 0;
    const typeText = () => {
      if (index < sequence.text.length) {
        setDisplayedText(prev => prev + sequence.text[index]);
        index++;
        setTimeout(typeText, sequence.delay);
      } else {
        setIsTyping(false);
        if (currentStep < sequences.length - 1) {
          setTimeout(() => setCurrentStep(prev => prev + 1), 1500);
        }
      }
    };

    if (sequence.text) {
      typeText();
    } else {
      setTimeout(() => setCurrentStep(prev => prev + 1), sequence.delay);
    }
  }, [currentStep]);

  const handleAcceptAwakening = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        {/* Terminal-like interface */}
        <div className="bg-black/80 border border-blue-500/30 rounded-lg p-8 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-6 text-blue-400">
            <Terminal className="w-5 h-5" />
            <span className="font-mono text-sm">ASCENDANT_SYSTEM_v2.1.7</span>
          </div>

          <div className="font-mono text-green-400 min-h-[200px]">
            {sequences.slice(0, currentStep).map((seq, index) => (
              <div key={index} className="mb-2">
                {seq.text && (
                  <span className={index < 4 ? "text-cyan-400" : "text-green-300"}>
                    {index < 4 ? "> " : ""}{seq.text}
                  </span>
                )}
              </div>
            ))}
            
            {currentStep < sequences.length && (
              <div className="mb-2">
                <span className={currentStep < 4 ? "text-cyan-400" : "text-green-300"}>
                  {currentStep < 4 ? "> " : ""}{displayedText}
                  {isTyping && <span className="animate-pulse">█</span>}
                </span>
              </div>
            )}
          </div>

          {currentStep >= sequences.length - 1 && !isTyping && (
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleAcceptAwakening}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 
                         text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 
                         transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
                         border border-purple-400/30"
              >
                ACCEPT AWAKENING
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
