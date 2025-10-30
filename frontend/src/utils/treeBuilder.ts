import { TreeNode } from '../types';

/**
 * Build a tree structure from JSON data for visualization
 */
export const buildTree = (data: any, parentPath: string = ''): TreeNode[] => {
  const nodes: TreeNode[] = [];

  if (data === null) {
    return [{
      key: 'null',
      value: null,
      type: 'null',
      path: parentPath,
    }];
  }

  if (Array.isArray(data)) {
    data.forEach((item, index) => {
      const path = `${parentPath}[${index}]`;
      const type = getType(item);

      if (typeof item === 'object' && item !== null) {
        nodes.push({
          key: `[${index}]`,
          value: item,
          type: type,
          path: path,
          children: buildTree(item, path),
          isExpanded: false,
        });
      } else {
        nodes.push({
          key: `[${index}]`,
          value: item,
          type: type,
          path: path,
        });
      }
    });
  } else if (typeof data === 'object') {
    Object.entries(data).forEach(([key, value]) => {
      const path = parentPath ? `${parentPath}.${key}` : key;
      const type = getType(value);

      if (typeof value === 'object' && value !== null) {
        nodes.push({
          key,
          value,
          type: type,
          path: path,
          children: buildTree(value, path),
          isExpanded: false,
        });
      } else {
        nodes.push({
          key,
          value,
          type: type,
          path: path,
        });
      }
    });
  }

  return nodes;
};

/**
 * Get the type of a value
 */
const getType = (value: any): string => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
};
