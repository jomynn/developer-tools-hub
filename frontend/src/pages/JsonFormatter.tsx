import React, { useState, useRef, useEffect } from 'react';
import { formatJson } from '../utils/api';
import CopyButton from '../components/CopyButton';
import ErrorMessage from '../components/ErrorMessage';
import { isProcessShortcut } from '../utils/keyboard';

interface JsonFormatterProps {
  onBack: () => void;
}

const JsonFormatter: React.FC<JsonFormatterProps> = ({ onBack }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState<boolean | null>(null);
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
      setError('Please enter JSON to format');
      return;
    }

    setLoading(true);
    setError('');
    setIsValid(null);

    try {
      const result = await formatJson(input, 'format');
      if (result.success && result.result) {
        setOutput(result.result);
        setIsValid(true);
        setError('');
      } else {
        setError(result.error || 'Failed to format JSON');
        setOutput('');
        setIsValid(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to format JSON');
      setOutput('');
      setIsValid(false);
    } finally {
      setLoading(false);
    }
  };

  const handleMinify = async () => {
    if (!input.trim()) {
      setError('Please enter JSON to minify');
      return;
    }

    setLoading(true);
    setError('');
    setIsValid(null);

    try {
      const result = await formatJson(input, 'minify');
      if (result.success && result.result) {
        setOutput(result.result);
        setIsValid(true);
        setError('');
      } else {
        setError(result.error || 'Failed to minify JSON');
        setOutput('');
        setIsValid(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to minify JSON');
      setOutput('');
      setIsValid(false);
    } finally {
      setLoading(false);
    }
  };

  const handleValidate = async () => {
    if (!input.trim()) {
      setError('Please enter JSON to validate');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await formatJson(input, 'validate');
      if (result.isValid) {
        setIsValid(true);
        setError('');
        setOutput('✓ Valid JSON');
      } else {
        setIsValid(false);
        setError(result.error || 'Invalid JSON');
        setOutput('');
      }
    } catch (err) {
      setIsValid(false);
      setError(err instanceof Error ? err.message : 'Failed to validate JSON');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInput('');
    setOutput('');
    setError('');
    setIsValid(null);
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
            <div className="text-4xl">{'{}'}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                JSON Formatter
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Format, minify, and validate JSON data
              </p>
            </div>
          </div>

          {error && <ErrorMessage message={error} />}

          {isValid === true && !error && (
            <div className="success-message animate-slide-up mb-4">
              ✓ Valid JSON
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Input JSON
              </label>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='{"name": "John", "age": 30}'
                className="tool-textarea scrollbar-thin"
                rows={15}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Output
              </label>
              <textarea
                value={output}
                readOnly
                placeholder="Formatted JSON will appear here..."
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
              {loading ? 'Processing...' : 'Format'}
            </button>
            <button
              onClick={handleMinify}
              disabled={loading || !input.trim()}
              className="button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Minify
            </button>
            <button
              onClick={handleValidate}
              disabled={loading || !input.trim()}
              className="button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Validate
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

export default JsonFormatter;
