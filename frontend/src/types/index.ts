// Tool types
export type ToolId = 'json' | 'sql' | 'api-visualizer' | 'base64';

export interface Tool {
  id: ToolId;
  title: string;
  description: string;
  icon: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  result?: T;
  error?: string;
  isValid?: boolean;
}

// Tree node for API visualizer
export interface TreeNode {
  key: string;
  value: any;
  type: string;
  path: string;
  children?: TreeNode[];
  isExpanded?: boolean;
}
