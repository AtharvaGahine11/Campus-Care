const path = require('path');
const { defineConfig } = require('cypress');
const webpackPreprocessor = require('@cypress/webpack-preprocessor');

const webpackOptions = {
  mode: 'development',
  context: __dirname,
  resolve: {
    extensions: ['.js', '.mjs', '.json'],
    modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
  },
  module: {
    rules: [],
  },
};

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CAMPUSCARE_BASE_URL || 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    screenshotOnRunFailure: true,
    screenshotsFolder: 'cypress/screenshots',
    video: false,
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 10000,
    env: {
      studentEmail: process.env.CAMPUSCARE_STUDENT_EMAIL || 'student@campuscare.edu',
      studentPassword: process.env.CAMPUSCARE_STUDENT_PASSWORD || 'Student@123',
    },
    setupNodeEvents(on) {
      on(
        'file:preprocessor',
        webpackPreprocessor({
          webpackOptions,
        })
      );
    },
  },
});
