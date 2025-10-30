import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ErrorMessage from '../ErrorMessage';

describe('ErrorMessage', () => {
  it('should render error message', () => {
    render(<ErrorMessage message="Test error" />);
    expect(screen.getByText('Test error')).toBeInTheDocument();
  });

  it('should not render when message is empty', () => {
    const { container } = render(<ErrorMessage message="" />);
    expect(container.firstChild).toBeNull();
  });

  it('should have correct styling classes', () => {
    const { container } = render(<ErrorMessage message="Test error" />);
    const element = container.querySelector('.error-message');
    expect(element).toBeInTheDocument();
  });

  it('should render with animation class', () => {
    const { container } = render(<ErrorMessage message="Test error" />);
    const element = container.querySelector('.animate-slide-up');
    expect(element).toBeInTheDocument();
  });
});
