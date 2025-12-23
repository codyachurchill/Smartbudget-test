
import React, { useState, useEffect, useRef } from 'react';
import { parseCommand } from '../utils';
import { AppCommand } from '../types';

interface CommandBoxProps {
  onCommand: (cmd: AppCommand) => void;
}

const CommandBox: React.FC<CommandBoxProps> = ({ onCommand }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = parseCommand(input);
    if (cmd) {
      onCommand(cmd);
      setInput('');
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="sticky bottom-4 left-0 right-0 px-4 md:px-8 max-w-4xl mx-auto z-50">
      <form 
        onSubmit={handleSubmit}
        className={`bg-white rounded-2xl shadow-2xl border-2 transition-all duration-200 overflow-hidden flex items-center p-2 
          ${error ? 'border-red-500 bg-red-50 animate-shake' : 'border-slate-200 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-100'}`}
      >
        <div className="flex items-center px-4 bg-slate-50 rounded-lg text-slate-400 mr-2">
          <span className="text-xs font-bold mono">CMD</span>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type '50 4' to spend $50, '2000 0' for income, or 'reset'..."
          className="flex-1 bg-transparent py-3 outline-none text-slate-800 font-medium placeholder:text-slate-400"
        />
        <button 
          type="submit"
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-colors shadow-sm"
        >
          Execute
        </button>
      </form>
      <div className="mt-2 text-center">
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
          Press <span className="bg-slate-200 px-1 rounded">/</span> to focus • Line 0 = Income • Type 'reset' to wipe data
        </p>
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}</style>
    </div>
  );
};

export default CommandBox;
