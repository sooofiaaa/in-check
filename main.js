// Entry point for the In-check backend.
// Currently only starts the Express server; more functionality may be added later,
// depending on how we structure the GPT integration and the frontend-related files.

// Start the Express server 
require('./server/server');

// Startup confirmation – can be removed later
console.log('✅ In-check backend started');