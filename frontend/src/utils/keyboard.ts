/**
 * Keyboard shortcut utilities
 */

export type ShortcutHandler = (event: KeyboardEvent) => void;

/**
 * Check if Ctrl+Enter or Cmd+Enter is pressed
 */
export const isProcessShortcut = (event: KeyboardEvent): boolean => {
  return (event.ctrlKey || event.metaKey) && event.key === 'Enter';
};

/**
 * Add keyboard shortcut listener
 */
export const addShortcutListener = (
  element: HTMLElement | null,
  handler: ShortcutHandler
): (() => void) => {
  if (!element) return () => {};

  const wrappedHandler = (event: Event) => {
    handler(event as KeyboardEvent);
  };

  element.addEventListener('keydown', wrappedHandler);

  // Return cleanup function
  return () => {
    element.removeEventListener('keydown', wrappedHandler);
  };
};
