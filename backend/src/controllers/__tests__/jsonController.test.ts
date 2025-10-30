import { Request, Response } from 'express';
import { formatJsonHandler } from '../jsonController';
import { JsonFormatRequest, JsonFormatResponse } from '../../types';

describe('jsonController', () => {
  let mockRequest: Partial<Request<{}, {}, JsonFormatRequest>>;
  let mockResponse: Partial<Response<JsonFormatResponse>>;
  let jsonFunc: jest.Mock;
  let statusFunc: jest.Mock;

  beforeEach(() => {
    jsonFunc = jest.fn();
    statusFunc = jest.fn().mockReturnValue({ json: jsonFunc });

    mockRequest = {
      body: {} as JsonFormatRequest,
    };

    mockResponse = {
      json: jsonFunc,
      status: statusFunc,
    };
  });

  describe('formatJsonHandler', () => {
    it('should format valid JSON', async () => {
      mockRequest.body = {
        json: '{"name":"John"}',
        action: 'format',
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(jsonFunc).toHaveBeenCalledWith({
        success: true,
        result: expect.stringContaining('"name"'),
        isValid: true,
      });
    });

    it('should minify JSON', async () => {
      mockRequest.body = {
        json: '{\n  "name": "John"\n}',
        action: 'minify',
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(jsonFunc).toHaveBeenCalledWith({
        success: true,
        result: '{"name":"John"}',
        isValid: true,
      });
    });

    it('should validate JSON', async () => {
      mockRequest.body = {
        json: '{"name":"John"}',
        action: 'validate',
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(jsonFunc).toHaveBeenCalledWith({
        success: true,
        isValid: true,
      });
    });

    it('should return error for invalid JSON', async () => {
      mockRequest.body = {
        json: '{invalid}',
        action: 'format',
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
      expect(jsonFunc).toHaveBeenCalledWith({
        success: false,
        error: expect.any(String),
      });
    });

    it('should return error for missing JSON', async () => {
      mockRequest.body = {
        json: '',
        action: 'format',
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
      expect(jsonFunc).toHaveBeenCalledWith({
        success: false,
        error: 'JSON string is required',
      });
    });

    it('should return error for invalid action', async () => {
      mockRequest.body = {
        json: '{"name":"John"}',
        action: 'invalid' as any,
      };

      await formatJsonHandler(
        mockRequest as Request<{}, {}, JsonFormatRequest>,
        mockResponse as Response<JsonFormatResponse>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
    });
  });
});
