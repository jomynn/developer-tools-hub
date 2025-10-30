import React, { useState, useRef, useEffect } from 'react';
import { visualizeApi } from '../utils/api';
import ErrorMessage from '../components/ErrorMessage';
import TreeView from '../components/TreeView';
import { buildTree } from '../utils/treeBuilder';
import { TreeNode } from '../types';
import { isProcessShortcut } from '../utils/keyboard';

interface ApiVisualizerProps {
  onBack: () => void;
}

const ApiVisualizer: React.FC<ApiVisualizerProps> = ({ onBack }) => {
  const [input, setInput] = useState('');
  const [format, setFormat] = useState<'json' | 'xml'>('json');
  const [treeData, setTreeData] = useState<TreeNode[] | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (isProcessShortcut(e) && input.trim()) {
        e.preventDefault();
        handleVisualize();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [input, format]);

  const handleVisualize = async () => {
    if (!input.trim()) {
      setError('Please enter data to visualize');
      return;
    }

    setLoading(true);
    setError('');
    setTreeData(null);

    try {
      const result = await visualizeApi(input, format);
      if (result.success && result.result) {
        const tree = buildTree(result.result);
        setTreeData(tree);
        setError('');
      } else {
        setError(result.error || 'Failed to visualize data');
        setTreeData(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to visualize data');
      setTreeData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput('');
    setTreeData(null);
    setError('');
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-[calc(100vh-80px)] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="button-secondary flex items-center space-x-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            <span>Back to Tools</span>
          </button>
        </div>

        <div className="tool-card">
          <div className="flex items-center space-x-3 mb-6">
            <div className="text-4xl">🌳</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                API Response Visualizer
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Visualize JSON/XML responses in an interactive tree
              </p>
            </div>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Response Format
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="json"
                  checked={format === 'json'}
                  onChange={(e) => setFormat(e.target.value as 'json')}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="text-gray-700 dark:text-gray-300">JSON</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  value="xml"
                  checked={format === 'xml'}
                  onChange={(e) => setFormat(e.target.value as 'xml')}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="text-gray-700 dark:text-gray-300">XML</span>
              </label>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              API Response
            </label>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                format === 'json'
                  ? '{"users": [{"id": 1, "name": "John"}]}'
                  : '<users><user id="1"><name>John</name></user></users>'
              }
              className="tool-textarea scrollbar-thin"
              rows={10}
            />
          </div>

          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={handleVisualize}
              disabled={loading || !input.trim()}
              className="button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Visualize'}
            </button>
            <button onClick={handleClear} className="button-secondary">
              Clear
            </button>
          </div>

          {treeData && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Tree View
                </h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  Hover over items to copy their path
                </span>
              </div>
              <div className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-white dark:bg-gray-800 max-h-[600px] overflow-auto scrollbar-thin">
                <TreeView nodes={treeData} />
              </div>
            </div>
          )}

          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Tip: Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono">Ctrl+Enter</kbd> to visualize
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiVisualizer;
