const UIManager = require('../src/ui/UIManager');

describe('UIManager', () => {
  let manager;

  beforeEach(() => {
    manager = new UIManager();
  });

  test('should initialize UIManager', () => {
    manager.initialize();
    expect(manager.getState().isInitialized).toBe(true);
  });

  test('should add component to the manager', () => {
    manager.addComponent('Header');
    const state = manager.getState();
    expect(state.components).toContain('Header');
  });

  test('should not duplicate components', () => {
    manager.addComponent('Button');
    manager.addComponent('Button');
    const state = manager.getState();
    expect(state.components.filter(c => c === 'Button').length).toBe(1);
  });

  test('should change theme', () => {
    manager.setTheme('dark');
    expect(manager.getState().theme).toBe('dark');
  });

  test('should have light theme by default', () => {
    expect(manager.getState().theme).toBe('light');
  });

  test('should have empty components array initially', () => {
    expect(manager.getState().components.length).toBe(0);
  });
});
