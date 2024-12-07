const { defineConfig } = require('cypress')

module.exports = defineConfig({
  // setupNodeEvents can be defined in either
  // the e2e or component configuration
  defaultCommandTimeout: 10000,
  requestTimeout: 20000,        
  responseTimeout: 20000,       
  pageLoadTimeout: 60000,
  e2e: {
    testIsolation: true,
    setupNodeEvents(on, config) {
      require('@cypress/code-coverage/task')(on, config)
      // include any other plugin code...

      // It's IMPORTANT to return the config object
      // with any changed environment variables
      return config
    },
  },
})