import React, { useState, useRef, useEffect } from 'react';
import { formatSql } from '../utils/api';
import CopyButton from '../components/CopyButton';
import ErrorMessage from '../components/ErrorMessage';
import { isProcessShortcut } from '../utils/keyboard';

interface SqlFormatterProps {
  onBack: () => void;
}

const SqlFormatter: React.FC<SqlFormatterProps> = ({ onBack }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (isProcessShortcut(e) && input.trim()) {
        e.preventDefault();
        handleFormat();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [input]);

  const handleFormat = async () => {
    if (!input.trim()) {
      setError('Please enter SQL to format');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await formatSql(input);
      if (result.success && result.result) {
        setOutput(result.result);
        setError('');
      } else {
        setError(result.error || 'Failed to format SQL');
        setOutput('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to format SQL');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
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
            <div className="text-4xl">🗄️</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                SQL Formatter
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Format SQL queries with proper indentation
              </p>
            </div>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Input SQL
              </label>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="SELECT * FROM users WHERE id = 1;"
                className="tool-textarea scrollbar-thin"
                rows={15}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Formatted SQL
              </label>
              <textarea
                value={output}
                readOnly
                placeholder="Formatted SQL will appear here..."
                className="tool-textarea scrollbar-thin bg-gray-50 dark:bg-gray-800"
                rows={15}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={handleFormat}
              disabled={loading || !input.trim()}
              className="button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Formatting...' : 'Format'}
            </button>
            <CopyButton text={output} disabled={!output} />
            <button onClick={handleClear} className="button-secondary">
              Clear
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Tip: Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono">Ctrl+Enter</kbd> to format
          </div>
        </div>
      </div>
    </div>
  );
};

export default SqlFormatter;
