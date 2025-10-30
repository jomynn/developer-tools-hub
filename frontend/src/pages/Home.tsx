import React from 'react';
import ToolCard from '../components/ToolCard';
import { Tool } from '../types';

interface HomeProps {
  onSelectTool: (toolId: string) => void;
}

const tools: Tool[] = [
  {
    id: 'json',
    title: 'JSON Formatter',
    description: 'Format, minify, and validate JSON data with ease',
    icon: '{}',
  },
  {
    id: 'sql',
    title: 'SQL Formatter',
    description: 'Format SQL queries with proper indentation and syntax',
    icon: '🗄️',
  },
  {
    id: 'api-visualizer',
    title: 'API Response Visualizer',
    description: 'Visualize JSON/XML API responses in an interactive tree',
    icon: '🌳',
  },
  {
    id: 'base64',
    title: 'Base64 Encoder/Decoder',
    description: 'Encode and decode Base64 strings quickly',
    icon: '🔐',
  },
];

const Home: React.FC<HomeProps> = ({ onSelectTool }) => {
  return (
    <div className="min-h-[calc(100vh-80px)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Choose Your Tool
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Select from our collection of developer tools to streamline your workflow.
            All tools support keyboard shortcuts (Ctrl+Enter) and dark mode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              onClick={() => onSelectTool(tool.id)}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center space-x-2">
              <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono">
                Ctrl
              </kbd>
              <span>+</span>
              <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono">
                Enter
              </kbd>
              <span>to process</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
