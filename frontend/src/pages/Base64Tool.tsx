import React, { useState, useRef, useEffect } from 'react';
import { encodeBase64, decodeBase64 } from '../utils/api';
import CopyButton from '../components/CopyButton';
import ErrorMessage from '../components/ErrorMessage';
import { isProcessShortcut } from '../utils/keyboard';

interface Base64ToolProps {
  onBack: () => void;
}

const Base64Tool: React.FC<Base64ToolProps> = ({ onBack }) => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (isProcessShortcut(e) && input.trim()) {
        e.preventDefault();
        handleProcess();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [input, mode]);

  const handleProcess = async () => {
    if (!input.trim()) {
      setError(`Please enter text to ${mode}`);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result =
        mode === 'encode'
          ? await encodeBase64(input)
          : await decodeBase64(input);

      if (result.success && result.result) {
        setOutput(result.result);
        setError('');
      } else {
        setError(result.error || `Failed to ${mode} text`);
        setOutput('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to ${mode} text`);
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleEncode = async () => {
    setMode('encode');
    if (!input.trim()) {
      setError('Please enter text to encode');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await encodeBase64(input);
      if (result.success && result.result) {
        setOutput(result.result);
        setError('');
      } else {
        setError(result.error || 'Failed to encode text');
        setOutput('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to encode text');
      setOutput('');
    } finally {
      setLoading(false);
    }
  };

  const handleDecode = async () => {
    setMode('decode');
    if (!input.trim()) {
      setError('Please enter Base64 to decode');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await decodeBase64(input);
      if (result.success && result.result) {
        setOutput(result.result);
        setError('');
      } else {
        setError(result.error || 'Failed to decode Base64');
        setOutput('');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to decode Base64');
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

  const handleSwap = () => {
    const temp = input;
    setInput(output);
    setOutput(temp);
    setMode(mode === 'encode' ? 'decode' : 'encode');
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
            <div className="text-4xl">🔐</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Base64 Encoder/Decoder
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Encode and decode Base64 strings
              </p>
            </div>
          </div>

          {error && <ErrorMessage message={error} />}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Input
              </label>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter text to encode or Base64 to decode..."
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
                placeholder="Result will appear here..."
                className="tool-textarea scrollbar-thin bg-gray-50 dark:bg-gray-800"
                rows={15}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={handleEncode}
              disabled={loading || !input.trim()}
              className="button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && mode === 'encode' ? 'Encoding...' : 'Encode'}
            </button>
            <button
              onClick={handleDecode}
              disabled={loading || !input.trim()}
              className="button-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading && mode === 'decode' ? 'Decoding...' : 'Decode'}
            </button>
            <button
              onClick={handleSwap}
              disabled={!output}
              className="button-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg
                className="w-4 h-4 inline mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
              Swap
            </button>
            <CopyButton text={output} disabled={!output} />
            <button onClick={handleClear} className="button-secondary">
              Clear
            </button>
          </div>

          <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Tip: Press <kbd className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-mono">Ctrl+Enter</kbd> to process
          </div>
        </div>
      </div>
    </div>
  );
};

export default Base64Tool;
