import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ToolCard from '../ToolCard';

describe('ToolCard', () => {
  const mockTool = {
    id: 'json' as const,
    title: 'JSON Formatter',
    description: 'Format JSON data',
    icon: '{}',
  };

  it('should render tool card with title and description', () => {
    render(<ToolCard tool={mockTool} onClick={() => {}} />);

    expect(screen.getByText('JSON Formatter')).toBeInTheDocument();
    expect(screen.getByText('Format JSON data')).toBeInTheDocument();
  });

  it('should render tool icon', () => {
    render(<ToolCard tool={mockTool} onClick={() => {}} />);
    expect(screen.getByText('{}')).toBeInTheDocument();
  });

  it('should call onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<ToolCard tool={mockTool} onClick={handleClick} />);

    const card = screen.getByText('JSON Formatter').closest('div');
    fireEvent.click(card!);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should have cursor-pointer class', () => {
    render(<ToolCard tool={mockTool} onClick={() => {}} />);
    const card = screen.getByText('JSON Formatter').closest('div');
    expect(card).toHaveClass('cursor-pointer');
  });

  it('should show "Open tool" text', () => {
    render(<ToolCard tool={mockTool} onClick={() => {}} />);
    expect(screen.getByText('Open tool')).toBeInTheDocument();
  });
});
