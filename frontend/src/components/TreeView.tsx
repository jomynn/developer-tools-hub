import React, { useState } from 'react';
import { TreeNode } from '../types';
import { copyToClipboard } from '../utils/clipboard';

interface TreeViewProps {
  nodes: TreeNode[];
  level?: number;
}

const TreeView: React.FC<TreeViewProps> = ({ nodes, level = 0 }) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const toggleNode = (path: string) => {
    setExpandedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
  };

  const handleCopyPath = async (path: string) => {
    const success = await copyToClipboard(path);
    if (success) {
      setCopiedPath(path);
      setTimeout(() => setCopiedPath(null), 2000);
    }
  };

  const getTypeColor = (type: string): string => {
    switch (type) {
      case 'string':
        return 'text-green-600 dark:text-green-400';
      case 'number':
        return 'text-blue-600 dark:text-blue-400';
      case 'boolean':
        return 'text-purple-600 dark:text-purple-400';
      case 'null':
        return 'text-gray-500 dark:text-gray-400';
      case 'object':
        return 'text-orange-600 dark:text-orange-400';
      case 'array':
        return 'text-pink-600 dark:text-pink-400';
      default:
        return 'text-gray-700 dark:text-gray-300';
    }
  };

  const formatValue = (value: any, type: string): string => {
    if (type === 'string') return `"${value}"`;
    if (type === 'null') return 'null';
    if (type === 'boolean') return value.toString();
    if (type === 'number') return value.toString();
    return '';
  };

  return (
    <div className="font-mono text-sm">
      {nodes.map((node, index) => {
        const hasChildren = node.children && node.children.length > 0;
        const isExpanded = expandedNodes.has(node.path);
        const indent = level * 20;

        return (
          <div key={`${node.path}-${index}`} className="group">
            <div
              className="flex items-center py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded px-2"
              style={{ paddingLeft: `${indent + 8}px` }}
            >
              {hasChildren && (
                <button
                  onClick={() => toggleNode(node.path)}
                  className="mr-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
                >
                  {isExpanded ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              )}
              {!hasChildren && <span className="mr-2 w-4"></span>}

              <span className="text-gray-800 dark:text-gray-200 font-semibold">
                {node.key}:
              </span>

              {!hasChildren && (
                <>
                  <span className={`ml-2 ${getTypeColor(node.type)}`}>
                    {formatValue(node.value, node.type)}
                  </span>
                  <span className="ml-2 text-xs text-gray-400 dark:text-gray-500">
                    {node.type}
                  </span>
                </>
              )}

              {hasChildren && (
                <span className={`ml-2 text-xs ${getTypeColor(node.type)}`}>
                  {node.type}
                  {node.type === 'array' && ` [${node.children?.length}]`}
                </span>
              )}

              <button
                onClick={() => handleCopyPath(node.path)}
                className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 px-2 py-1 rounded"
              >
                {copiedPath === node.path ? '✓ Copied' : 'Copy path'}
              </button>
            </div>

            {hasChildren && isExpanded && node.children && (
              <TreeView nodes={node.children} level={level + 1} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TreeView;
