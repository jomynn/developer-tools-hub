import { describe, it, expect } from 'vitest';
import { buildTree } from '../treeBuilder';

describe('treeBuilder utility', () => {
  describe('buildTree', () => {
    it('should build tree from simple object', () => {
      const data = { name: 'John', age: 30 };
      const tree = buildTree(data);

      expect(tree).toHaveLength(2);
      expect(tree[0]).toMatchObject({
        key: 'name',
        value: 'John',
        type: 'string',
        path: 'name',
      });
      expect(tree[1]).toMatchObject({
        key: 'age',
        value: 30,
        type: 'number',
        path: 'age',
      });
    });

    it('should build tree from nested object', () => {
      const data = {
        user: {
          name: 'John',
          age: 30,
        },
      };
      const tree = buildTree(data);

      expect(tree).toHaveLength(1);
      expect(tree[0].key).toBe('user');
      expect(tree[0].type).toBe('object');
      expect(tree[0].children).toHaveLength(2);
    });

    it('should build tree from array', () => {
      const data = [1, 2, 3];
      const tree = buildTree(data);

      expect(tree).toHaveLength(3);
      expect(tree[0]).toMatchObject({
        key: '[0]',
        value: 1,
        type: 'number',
        path: '[0]',
      });
    });

    it('should handle null values', () => {
      const data = { value: null };
      const tree = buildTree(data);

      expect(tree).toHaveLength(1);
      expect(tree[0]).toMatchObject({
        key: 'value',
        value: null,
        type: 'null',
      });
    });

    it('should handle boolean values', () => {
      const data = { active: true, disabled: false };
      const tree = buildTree(data);

      expect(tree).toHaveLength(2);
      expect(tree[0].type).toBe('boolean');
      expect(tree[1].type).toBe('boolean');
    });

    it('should handle empty object', () => {
      const data = {};
      const tree = buildTree(data);

      expect(tree).toHaveLength(0);
    });

    it('should handle empty array', () => {
      const data: any[] = [];
      const tree = buildTree(data);

      expect(tree).toHaveLength(0);
    });

    it('should build correct paths for nested structures', () => {
      const data = {
        users: [
          { name: 'John', age: 30 },
          { name: 'Jane', age: 25 },
        ],
      };
      const tree = buildTree(data);

      const usersNode = tree[0];
      expect(usersNode.path).toBe('users');
      expect(usersNode.children![0].path).toBe('users[0]');
      expect(usersNode.children![0].children![0].path).toBe('users[0].name');
    });
  });
});
