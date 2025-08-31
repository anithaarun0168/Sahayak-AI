import React from 'react';
import { PROMPTS } from './constants.tsx';
import type { Prompt, UserProfile } from './types.ts';

interface SidebarProps {
  currentView: number | string;
  onSelectView: (id: number | string) => void;
  user: UserProfile | null;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onSelectView, user }) => {
  return (
    <aside className="w-20 md:w-64 bg-gray-800 p-2 md:p-4 flex flex-col h-full flex-shrink-0 transition-all duration-300 ease-in-out">
      <div className="flex-1 overflow-y-auto">
          <h1 className="text-xl font-bold text-white mb-2 pt-4 hidden md:block">SahayakAI</h1>
          <h2 className="text-sm text-gray-400 mb-6 hidden md:block">AI Tools</h2>
          <nav>
            <ul>
              {PROMPTS.map((prompt: Prompt) => (
                <li key={prompt.id} className="mb-2">
                  <button
                    onClick={() => onSelectView(prompt.id)}
                    title={prompt.title}
                    className={`w-full flex items-center justify-center md:justify-start p-3 rounded-lg transition-colors duration-200 ${
                      currentView === prompt.id
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <div className="md:mr-3">{prompt.icon}</div>
                    <span className="flex-1 text-sm font-medium hidden md:inline-block">{prompt.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
