/**
 * UIManager - Manages the user interface
 */

class UIManager {
  constructor() {
    this.state = {
      isInitialized: false,
      theme: 'light',
      components: []
    };
  }

  /**
   * Initialize the UI manager
   */
  initialize() {
    this.state.isInitialized = true;
    console.log('UIManager initialized with theme:', this.state.theme);
  }

  /**
   * Add a component to the interface
   * @param {string} componentName - Name of the component
   */
  addComponent(componentName) {
    if (!this.state.components.includes(componentName)) {
      this.state.components.push(componentName);
      console.log(`Component added: ${componentName}`);
    }
  }

  /**
   * Get current state
   * @returns {Object} Current state
   */
  getState() {
    return this.state;
  }

  /**
   * Set theme
   * @param {string} theme - Theme name
   */
  setTheme(theme) {
    this.state.theme = theme;
    console.log(`Theme changed to: ${theme}`);
  }
}

module.exports = UIManager;
