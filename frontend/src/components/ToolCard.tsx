import React from 'react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  onClick: () => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="tool-card cursor-pointer hover:scale-105 animate-fade-in"
    >
      <div className="text-4xl mb-4">{tool.icon}</div>
      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
        {tool.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400">{tool.description}</p>
      <div className="mt-4 flex items-center text-primary-600 dark:text-primary-400 font-medium">
        Open tool
        <svg
          className="w-4 h-4 ml-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
};

export default ToolCard;
