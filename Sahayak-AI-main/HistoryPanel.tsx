import React, { useState } from 'react';
import type { HistoryItem } from '../types.ts';
import { ArchiveBoxIcon, ChevronLeftIcon, ChevronRightIcon } from './icons.tsx';

interface HistoryPanelProps {
  isVisible: boolean;
  onToggle: () => void;
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({
  isVisible,
  onToggle,
  history,
  onSelectItem,
  onClearHistory,
}) => {
  return (
    <div className="flex flex-shrink-0">
      <div className={`
        bg-gray-800 border-l-2 border-gray-700 flex flex-col h-full
        transition-all duration-300 ease-in-out
        ${isVisible ? 'w-full md:w-64 lg:w-72' : 'w-0'}
      `}>
        {isVisible && (
          <div className="flex flex-col h-full p-4 overflow-hidden">
            <div className="flex items-center justify-between pb-3 border-b border-gray-600 mb-3 flex-shrink-0">
              <div className="flex items-center gap-2">
                <ArchiveBoxIcon className="h-5 w-5 text-blue-400" />
                <h2 className="text-lg font-bold text-white">History</h2>
              </div>
              <button
                onClick={onClearHistory}
                disabled={history.length === 0}
                className="text-xs text-gray-400 hover:text-white hover:bg-gray-700 rounded px-2 py-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Clear history for this tool"
              >
                Clear
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 -mr-2">
              {history.length === 0 ? (
                <div className="text-center text-gray-400 pt-10 text-sm">
                  <p>No history for this tool yet.</p>
                  <p className="mt-2">Generated content will appear here.</p>
                </div>
              ) : (
                <ul>
                  {history.map((item) => (
                    <li key={item.id} className="mb-2">
                      <button
                        onClick={() => onSelectItem(item)}
                        className="w-full text-left p-2 rounded-lg transition-colors duration-200 text-gray-300 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title={`Load response for: ${item.userInput}`}
                      >
                        <p className="text-sm font-medium truncate">
                          <span className="mr-2">📘</span>
                           Topic: {item.userInput}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(item.timestamp).toLocaleString()}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700 text-center text-xs text-gray-500 flex-shrink-0">
                <p>🗂️ Tip: Your search history is saved only on this device.</p>
            </div>
          </div>
        )}
      </div>

       <button
        onClick={onToggle}
        className="bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white h-16 w-6 self-center rounded-l-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
        aria-label={isVisible ? "Collapse history panel" : "Expand history panel"}
      >
        {isVisible ? <ChevronRightIcon className="h-5 w-5" /> : <ChevronLeftIcon className="h-5 w-5" />}
      </button>
    </div>
  );
};

export default HistoryPanel;
