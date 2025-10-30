// Request/Response types for API endpoints

export interface JsonFormatRequest {
  json: string;
  action: 'format' | 'minify' | 'validate';
}

export interface JsonFormatResponse {
  success: boolean;
  result?: string;
  error?: string;
  isValid?: boolean;
}

export interface SqlFormatRequest {
  sql: string;
}

export interface SqlFormatResponse {
  success: boolean;
  result?: string;
  error?: string;
}

export interface VisualizeApiRequest {
  data: string;
  format: 'json' | 'xml';
}

export interface VisualizeApiResponse {
  success: boolean;
  result?: any;
  error?: string;
}

export interface Base64Request {
  text: string;
  action: 'encode' | 'decode';
}

export interface Base64Response {
  success: boolean;
  result?: string;
  error?: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
}
