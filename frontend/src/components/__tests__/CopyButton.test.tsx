import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CopyButton from '../CopyButton';

describe('CopyButton', () => {
  it('should render copy button', () => {
    render(<CopyButton text="test text" />);
    expect(screen.getByText('Copy')).toBeInTheDocument();
  });

  it('should be disabled when text is empty', () => {
    render(<CopyButton text="" />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should be disabled when disabled prop is true', () => {
    render(<CopyButton text="test" disabled={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should show "Copied!" after clicking', async () => {
    render(<CopyButton text="test text" />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });

  it('should call clipboard API when clicked', async () => {
    const testText = 'test text';
    render(<CopyButton text={testText} />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    await waitFor(() => {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(testText);
    });
  });

  it('should show copied state temporarily', async () => {
    render(<CopyButton text="test" />);
    const button = screen.getByRole('button');

    fireEvent.click(button);

    // Should show "Copied!" after clicking
    await waitFor(() => {
      expect(screen.getByText('Copied!')).toBeInTheDocument();
    });
  });
});
