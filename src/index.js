/**
 * Main application entry point
 */

const UIManager = require('./ui/UIManager');

// Initialize the application
const app = new UIManager();

console.log('Application started');
console.log('Version: 1.0.0');

app.initialize();
