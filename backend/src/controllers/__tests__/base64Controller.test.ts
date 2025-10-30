import { Request, Response } from 'express';
import { base64Handler } from '../base64Controller';
import { Base64Request, Base64Response } from '../../types';

describe('base64Controller', () => {
  let mockRequest: Partial<Request<{}, {}, Base64Request>>;
  let mockResponse: Partial<Response<Base64Response>>;
  let jsonFunc: jest.Mock;
  let statusFunc: jest.Mock;

  beforeEach(() => {
    jsonFunc = jest.fn();
    statusFunc = jest.fn().mockReturnValue({ json: jsonFunc });

    mockRequest = {
      body: {} as Base64Request,
    };

    mockResponse = {
      json: jsonFunc,
      status: statusFunc,
    };
  });

  describe('base64Handler', () => {
    it('should encode text to base64', async () => {
      mockRequest.body = {
        text: 'Hello World',
        action: 'encode',
      };

      await base64Handler(
        mockRequest as Request<{}, {}, Base64Request>,
        mockResponse as Response<Base64Response>
      );

      expect(jsonFunc).toHaveBeenCalledWith({
        success: true,
        result: 'SGVsbG8gV29ybGQ=',
      });
    });

    it('should decode base64 to text', async () => {
      mockRequest.body = {
        text: 'SGVsbG8gV29ybGQ=',
        action: 'decode',
      };

      await base64Handler(
        mockRequest as Request<{}, {}, Base64Request>,
        mockResponse as Response<Base64Response>
      );

      expect(jsonFunc).toHaveBeenCalledWith({
        success: true,
        result: 'Hello World',
      });
    });

    it('should return error for empty text', async () => {
      mockRequest.body = {
        text: '',
        action: 'encode',
      };

      await base64Handler(
        mockRequest as Request<{}, {}, Base64Request>,
        mockResponse as Response<Base64Response>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
      expect(jsonFunc).toHaveBeenCalledWith({
        success: false,
        error: 'Text is required',
      });
    });

    it('should return error for invalid base64', async () => {
      mockRequest.body = {
        text: 'Hello World', // Not valid base64
        action: 'decode',
      };

      await base64Handler(
        mockRequest as Request<{}, {}, Base64Request>,
        mockResponse as Response<Base64Response>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
      expect(jsonFunc).toHaveBeenCalledWith({
        success: false,
        error: 'Invalid Base64 string',
      });
    });

    it('should return error for invalid action', async () => {
      mockRequest.body = {
        text: 'test',
        action: 'invalid' as any,
      };

      await base64Handler(
        mockRequest as Request<{}, {}, Base64Request>,
        mockResponse as Response<Base64Response>
      );

      expect(statusFunc).toHaveBeenCalledWith(400);
      expect(jsonFunc).toHaveBeenCalledWith({
        success: false,
        error: 'Invalid action. Use: encode or decode',
      });
    });
  });
});
