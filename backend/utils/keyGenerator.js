const crypto = require('crypto');

// Kaam: Unique API key generate karta hai
// Format: ak_ + 48 random hex characters
function generateApiKey() {
  return 'ak_' + crypto.randomBytes(24).toString('hex');
}

module.exports = { generateApiKey };
